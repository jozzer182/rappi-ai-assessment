"""
FILE: export_manager.py
PURPOSE: Maneja la exportación de resultados del bot en formato CSV y PDF.
         El PDF incluye tanto el texto de la respuesta como el gráfico generado.
ROLE IN PROJECT: Capa de exportación. Invocada desde la UI cuando el usuario
                 hace click en los botones de descarga. No tiene dependencias
                 de los engines; trabaja con los datos ya procesados.
KEY CLASSES/FUNCTIONS: ExportManager, ExportManager.to_csv() → bytes,
                       ExportManager.to_pdf() → bytes,
                       ExportManager.fig_to_image_bytes() → bytes
DEPENDENCIES: Ninguna interna. Externas: pandas, plotly, reportlab.
AI MAINTENANCE NOTES: to_pdf() usa reportlab (no weasyprint) para evitar
                      dependencias de sistema. Si reportlab no está instalado,
                      to_pdf() lanza ImportError con instrucción pip clara.
                      fig_to_image_bytes() requiere kaleido para exportar
                      plotly a PNG — verificar que kaleido esté en requirements.txt.
                      Todos los métodos retornan bytes para usar con
                      st.download_button(data=bytes) directamente.
"""

import io
import re
from datetime import datetime
from typing import Optional

import pandas as pd

try:
    import plotly.graph_objects as go
except ImportError:
    go = None

# ── CONSTANTS ───────────────────────────────────────────────────────────

PDF_MARGIN_MM = 15
PDF_FONT_TITLE = 16
PDF_FONT_BODY = 11
PDF_FONT_CAPTION = 9
MAX_TABLE_ROWS_IN_PDF = 50
PDF_PAGE_WIDTH_PT = 595


# ── MAIN CLASS ───────────────────────────────────────────────────────────


class ExportManager:
    """Exporta respuestas del bot a CSV o PDF. Métodos stateless."""

    @staticmethod
    def to_csv(df: Optional[pd.DataFrame], filename_hint: str = "rappi_data") -> bytes:
        """Convierte un DataFrame a bytes CSV en UTF-8 con BOM (compatible Excel)."""
        if df is None or df.empty:
            return b""

        out = df.copy()
        for col in out.select_dtypes(include=["datetime64", "datetimetz"]).columns:
            out[col] = out[col].dt.strftime("%Y-%m-%dT%H:%M:%S")

        buf = io.BytesIO()
        buf.write(b"\xef\xbb\xbf")  # UTF-8 BOM
        buf.write(out.to_csv(index=False).encode("utf-8"))
        return buf.getvalue()

    @staticmethod
    def to_pdf(answer: str, df: Optional[pd.DataFrame] = None,
               fig=None, question: str = "",
               title: str = "Rappi AI — Reporte de Análisis",
               engine: str = "") -> bytes:
        """Genera PDF en memoria con título, pregunta, respuesta, tabla y gráfico."""
        try:
            from reportlab.lib.pagesizes import A4
            from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
            from reportlab.lib.units import mm
            from reportlab.lib import colors
            from reportlab.lib.enums import TA_LEFT, TA_CENTER
            from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer,
                                            Image, Table, TableStyle)
        except ImportError:
            raise ImportError(
                "reportlab no está instalado. Ejecuta: pip install reportlab>=4.0"
            )

        ORANGE = colors.HexColor("#FF441F")
        DARK = colors.HexColor("#1A1A2E")
        GREY_LIGHT = colors.HexColor("#F8F9FA")
        GREY_BORDER = colors.HexColor("#DEE2E6")

        buf = io.BytesIO()
        page_w, page_h = A4
        margin = PDF_MARGIN_MM * mm
        usable_w = page_w - 2 * margin

        doc = SimpleDocTemplate(buf, pagesize=A4,
                                leftMargin=margin, rightMargin=margin,
                                topMargin=margin, bottomMargin=margin)

        styles = getSampleStyleSheet()
        styles.add(ParagraphStyle(name="RappiTitle", fontSize=PDF_FONT_TITLE,
                                  spaceAfter=4, textColor=ORANGE,
                                  fontName="Helvetica-Bold"))
        styles.add(ParagraphStyle(name="RappiBody", fontSize=PDF_FONT_BODY,
                                  spaceAfter=6, leading=15, textColor=DARK))
        styles.add(ParagraphStyle(name="RappiH2", fontSize=13, spaceAfter=6,
                                  spaceBefore=10, leading=16, textColor=DARK,
                                  fontName="Helvetica-Bold"))
        styles.add(ParagraphStyle(name="RappiCaption", fontSize=PDF_FONT_CAPTION,
                                  textColor=colors.HexColor("#6B7280")))
        styles.add(ParagraphStyle(name="TableHeader", fontSize=9,
                                  textColor=colors.white, fontName="Helvetica-Bold",
                                  alignment=TA_CENTER, leading=12))
        styles.add(ParagraphStyle(name="TableCell", fontSize=9,
                                  textColor=DARK, leading=12, alignment=TA_LEFT))
        styles.add(ParagraphStyle(name="TableCellCenter", fontSize=9,
                                  textColor=DARK, leading=12, alignment=TA_CENTER))

        story = []

        # Header
        story.append(Paragraph(title, styles["RappiTitle"]))
        story.append(Spacer(1, 3 * mm))
        ts = datetime.now().strftime("%Y-%m-%d %H:%M")
        engine_label = {"pandasai": "PandasAI", "langgraph": "LangGraph"}.get(
            (engine or "").lower(), engine or "")
        caption_parts = [f"Generado: {ts}"]
        if engine_label:
            caption_parts.append(f"Motor: {engine_label}")
        story.append(Paragraph(" | ".join(caption_parts), styles["RappiCaption"]))
        story.append(Spacer(1, 6 * mm))

        # Pregunta
        if question:
            story.append(Paragraph(f"<b>Pregunta:</b> {question}", styles["RappiBody"]))
            story.append(Spacer(1, 3 * mm))

        # Análisis — parse markdown into paragraphs and inline tables
        if answer:
            ExportManager._render_markdown_to_story(
                answer, story, styles, colors, Table, TableStyle,
                Paragraph, Spacer, usable_w, ORANGE, GREY_LIGHT, GREY_BORDER, DARK
            )
            story.append(Spacer(1, 4 * mm))

        # DataFrame table
        if df is not None and not df.empty:
            ExportManager._df_to_pdf_table(
                df, story, styles, colors, Table, TableStyle,
                Paragraph, usable_w, ORANGE, GREY_LIGHT, GREY_BORDER
            )
            story.append(Spacer(1, 4 * mm))

        # Gráfico
        if fig is not None:
            img_bytes = ExportManager.fig_to_image_bytes(fig)
            if img_bytes:
                img_buf = io.BytesIO(img_bytes)
                story.append(Paragraph("<b>Gráfico:</b>", styles["RappiBody"]))
                story.append(Image(img_buf, width=usable_w, height=usable_w * 0.5))
            else:
                story.append(Paragraph("<i>Gráfico no disponible (kaleido no instalado)</i>",
                                       styles["RappiCaption"]))

        doc.build(story)
        return buf.getvalue()

    @staticmethod
    def fig_to_image_bytes(fig, width: int = 800, height: int = 400) -> Optional[bytes]:
        """Convierte figura Plotly a bytes PNG usando kaleido."""
        if fig is None:
            return None
        try:
            return fig.to_image(format="png", width=width, height=height, engine="kaleido")
        except Exception:
            return None

    # ── HELPERS ──────────────────────────────────────────────────────────

    @staticmethod
    def _clean_markdown(text: str) -> str:
        """Elimina sintaxis markdown del texto para incluir en PDF."""
        text = re.sub(r"#{1,6}\s*(.+)", lambda m: m.group(1).upper(), text)
        text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
        text = re.sub(r"\*(.+?)\*", r"<i>\1</i>", text)
        text = re.sub(r"^-\s+", "• ", text, flags=re.MULTILINE)
        text = re.sub(r"`(.+?)`", r"\1", text)
        return text

    @staticmethod
    def _render_markdown_to_story(text, story, styles, colors, Table, TableStyle,
                                   Paragraph, Spacer, usable_w,
                                   orange, grey_light, grey_border, dark):
        """Parses markdown text into reportlab elements, converting md tables."""
        # Pre-process: collapse blank lines between markdown table rows
        # LLMs often put \n\n between pipe-delimited rows
        prev = None
        while prev != text:
            prev = text
            text = re.sub(r'(\|[^\n]+\|)\s*\n\s*\n\s*(\|)', r'\1\n\2', text)

        lines = text.split("\n")
        i = 0
        while i < len(lines):
            line = lines[i]

            # Detect markdown table (line with |)
            if "|" in line and i + 1 < len(lines):
                table_lines = []
                while i < len(lines) and "|" in lines[i]:
                    stripped = lines[i].strip()
                    # Skip separator rows like |---|---|
                    if re.match(r"^\|[\s\-:|]+\|$", stripped):
                        i += 1
                        continue
                    cells = [c.strip() for c in stripped.strip("|").split("|")]
                    if cells:
                        table_lines.append(cells)
                    i += 1

                if len(table_lines) >= 2:
                    ExportManager._md_table_to_pdf(
                        table_lines, story, styles, Table, TableStyle,
                        Paragraph, usable_w, orange, grey_light, grey_border
                    )
                    story.append(Spacer(1, 3))
                    continue
                # If not a valid table, render as normal paragraphs
                for tl in table_lines:
                    story.append(Paragraph(" | ".join(tl), styles["RappiBody"]))
                continue

            # Headings
            heading_match = re.match(r"^(#{1,6})\s+(.+)", line)
            if heading_match:
                story.append(Paragraph(heading_match.group(2), styles["RappiH2"]))
                i += 1
                continue

            # Normal paragraph
            clean = line.strip()
            if clean:
                clean = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", clean)
                clean = re.sub(r"\*(.+?)\*", r"<i>\1</i>", clean)
                clean = re.sub(r"`(.+?)`", r"\1", clean)
                if clean.startswith("- "):
                    clean = "  -  " + clean[2:]
                clean = ExportManager._sanitize_for_pdf(clean)
                story.append(Paragraph(clean, styles["RappiBody"]))

            i += 1

    @staticmethod
    def _sanitize_for_pdf(text: str) -> str:
        """Remove/replace unicode chars that reportlab can't render with Helvetica.
        Preserves <b> and <i> HTML tags already in the text.
        """
        # Strip leftover markdown bold/italic (not yet converted to <b>/<i>)
        text = re.sub(r"\*\*(.+?)\*\*", r"\1", text)
        text = re.sub(r"(?<!</)\*(.+?)\*", r"\1", text)
        # Keep only chars that Helvetica/cp1252 can render:
        # ASCII printable, plus Western European accented chars (latin-1 supplement)
        # Also preserve HTML tags (<b>, <i>, etc.)
        cleaned = []
        for ch in text:
            cp = ord(ch)
            if cp < 128:             # ASCII printable + control (newline, tab)
                cleaned.append(ch)
            elif 160 <= cp <= 255:   # Latin-1 supplement (á, é, ñ, ü, etc.)
                cleaned.append(ch)
            elif cp in (8211, 8212): # en-dash, em-dash
                cleaned.append("-")
            elif cp in (8216, 8217): # smart single quotes
                cleaned.append("'")
            elif cp in (8220, 8221): # smart double quotes
                cleaned.append('"')
            elif cp == 8226:         # bullet •
                cleaned.append("-")
            elif cp == 8230:         # ellipsis …
                cleaned.append("...")
            # else: skip the character entirely (emojis, flags, squares, etc.)
        result = "".join(cleaned)
        # Clean up multiple spaces left after stripping chars
        result = re.sub(r"  +", " ", result).strip()
        return result

    @staticmethod
    def _md_table_to_pdf(table_lines, story, styles, Table, TableStyle,
                          Paragraph, usable_w, orange, grey_light, grey_border):
        """Converts parsed markdown table rows into a styled reportlab Table."""
        if not table_lines:
            return

        n_cols = max(len(row) for row in table_lines)
        col_w = usable_w / n_cols if n_cols else usable_w

        # Header row
        header_style = styles["TableHeader"]
        cell_style = styles["TableCell"]
        center_style = styles["TableCellCenter"]

        sanitize = ExportManager._sanitize_for_pdf
        header = table_lines[0]
        data = [[Paragraph(sanitize(str(c)), header_style) for c in header]]

        for row in table_lines[1:]:
            cells = []
            for j, val in enumerate(row):
                clean_val = sanitize(str(val))
                # Center numeric-looking values
                st = center_style if re.match(r"^[+-]?\d", clean_val.strip()) else cell_style
                cells.append(Paragraph(clean_val, st))
            # Pad if fewer columns
            while len(cells) < n_cols:
                cells.append(Paragraph("", cell_style))
            data.append(cells)

        table = Table(data, colWidths=[col_w] * n_cols, repeatRows=1)
        table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), orange),
            ("TEXTCOLOR", (0, 0), (-1, 0), grey_light),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, 0), 9),
            ("BOTTOMPADDING", (0, 0), (-1, 0), 8),
            ("TOPPADDING", (0, 0), (-1, 0), 8),
            ("FONTSIZE", (0, 1), (-1, -1), 9),
            ("TOPPADDING", (0, 1), (-1, -1), 6),
            ("BOTTOMPADDING", (0, 1), (-1, -1), 6),
            ("LEFTPADDING", (0, 0), (-1, -1), 8),
            ("RIGHTPADDING", (0, 0), (-1, -1), 8),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [grey_light, grey_light]),
            ("LINEBELOW", (0, 0), (-1, 0), 1.5, orange),
            ("LINEBELOW", (0, 1), (-1, -2), 0.5, grey_border),
            ("LINEBELOW", (0, -1), (-1, -1), 1, grey_border),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ]))
        story.append(table)

    @staticmethod
    def _df_to_pdf_table(df, story, styles, colors, Table, TableStyle,
                          Paragraph, usable_w, orange, grey_light, grey_border):
        """Añade tabla reportlab al story con formato profesional."""
        show_df = df.head(MAX_TABLE_ROWS_IN_PDF)
        n_cols = len(show_df.columns)
        col_w = usable_w / n_cols if n_cols else usable_w

        header_style = styles["TableHeader"]
        cell_style = styles["TableCell"]
        center_style = styles["TableCellCenter"]

        header = [Paragraph(str(c), header_style) for c in show_df.columns]
        data = [header]

        num_cols = set(show_df.select_dtypes(include="number").columns)

        for _, row in show_df.iterrows():
            cells = []
            for col_name, val in row.items():
                if col_name in num_cols and not pd.isna(val):
                    txt = f"{val:,.2f}" if isinstance(val, float) else str(val)
                    cells.append(Paragraph(txt, center_style))
                else:
                    cells.append(Paragraph(str(val)[:50], cell_style))
            data.append(cells)

        table = Table(data, colWidths=[col_w] * n_cols, repeatRows=1)
        table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), orange),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("FONTSIZE", (0, 0), (-1, 0), 9),
            ("BOTTOMPADDING", (0, 0), (-1, 0), 8),
            ("TOPPADDING", (0, 0), (-1, 0), 8),
            ("FONTSIZE", (0, 1), (-1, -1), 9),
            ("TOPPADDING", (0, 1), (-1, -1), 6),
            ("BOTTOMPADDING", (0, 1), (-1, -1), 6),
            ("LEFTPADDING", (0, 0), (-1, -1), 8),
            ("RIGHTPADDING", (0, 0), (-1, -1), 8),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1),
             [colors.white, colors.HexColor("#F8F9FA")]),
            ("LINEBELOW", (0, 0), (-1, 0), 1.5, orange),
            ("LINEBELOW", (0, 1), (-1, -2), 0.5, colors.HexColor("#DEE2E6")),
            ("LINEBELOW", (0, -1), (-1, -1), 1, colors.HexColor("#DEE2E6")),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ]))

        story.append(Paragraph("<b>Datos:</b>", styles["RappiBody"]))
        story.append(table)

        if len(df) > MAX_TABLE_ROWS_IN_PDF:
            story.append(Paragraph(
                f"<i>Mostrando {MAX_TABLE_ROWS_IN_PDF} de {len(df)} filas</i>",
                styles["RappiCaption"]))
