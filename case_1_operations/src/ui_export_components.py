"""
FILE: ui_export_components.py
PURPOSE: Componentes de Streamlit para renderizado de gráficos Plotly desde
         chart_data y botones de exportación (CSV/PDF) en el chat.
         Extraído de ui_components.py por tamaño.
ROLE IN PROJECT: Sub-capa de presentación. Importada por ui_components.py.
KEY CLASSES/FUNCTIONS: render_chart_section(), render_export_buttons()
DEPENDENCIES: chart_coordinator.py (ChartCoordinator). Externa: streamlit.
AI MAINTENANCE NOTES: render_export_buttons() usa un patrón de dos pasos para
                      el PDF (botón solicitud → spinner → download_button) porque
                      st.download_button no soporta generación lazy de contenido.
                      Los keys de widgets incluyen un hash del contenido del mensaje
                      para evitar DuplicateWidgetID en Streamlit.
"""

from datetime import datetime

import streamlit as st


# ── HELPERS ──────────────────────────────────────────────────────────

def _msg_key(message: dict) -> str:
    """Genera un sufijo único para keys de widgets basado en el mensaje."""
    answer = message.get("content", "") or message.get("answer", "") or ""
    return str(abs(hash(answer[:80])))


# ── CHART SECTION ────────────────────────────────────────────────────


def render_chart_section(message: dict, chart_coordinator) -> None:
    """Renderiza gráfico Plotly desde chart_data usando ChartCoordinator."""
    chart_data = message.get("chart_data")
    if not chart_data or not isinstance(chart_data, dict):
        return

    fig = chart_coordinator.build_from_chart_data(chart_data)
    if fig is not None:
        st.plotly_chart(fig, use_container_width=True,
                        key=f"chart_{_msg_key(message)}")
    else:
        st.caption("⚠️ No se pudo reconstruir el gráfico.")


# ── EXPORT BUTTONS ───────────────────────────────────────────────────


def render_export_buttons(message: dict, chart_coordinator) -> None:
    """Renderiza botones de descarga CSV y PDF si hay datos exportables."""
    export_csv = message.get("export_csv", b"")
    answer = message.get("content", "") or message.get("answer", "") or ""
    has_csv = isinstance(export_csv, bytes) and len(export_csv) > 0
    has_answer = len(answer) > 0

    if not has_csv and not has_answer:
        return

    ts = datetime.now().strftime("%Y%m%d_%H%M")
    mk = _msg_key(message)

    col_csv, col_pdf, _ = st.columns([1, 1, 4])

    with col_csv:
        if has_csv:
            st.download_button(
                label="⬇ CSV",
                data=export_csv,
                file_name=f"rappi_analysis_{ts}.csv",
                mime="text/csv",
                key=f"csv_{mk}",
                help="Descargar datos en CSV",
            )

    with col_pdf:
        if has_answer:
            pdf_key = f"pdf_requested_{mk}"
            if st.button("⬇ PDF", key=f"pdf_btn_{mk}",
                         help="Generar y descargar PDF"):
                st.session_state[pdf_key] = True

            if st.session_state.get(pdf_key, False):
                with st.spinner("Generando PDF..."):
                    question = message.get("question", "Análisis Rappi")
                    pdf_bytes = chart_coordinator.generate_pdf_bytes(
                        message, question
                    )
                st.download_button(
                    label="📄 Descargar PDF",
                    data=pdf_bytes,
                    file_name=f"rappi_report_{ts}.pdf",
                    mime="application/pdf",
                    key=f"pdf_dl_{mk}",
                )
