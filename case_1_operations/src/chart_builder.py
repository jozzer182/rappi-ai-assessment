"""
FILE: chart_builder.py
PURPOSE: Detecta automáticamente qué tipo de gráfico aplica a una respuesta
         del bot y construye la figura Plotly correspondiente.
ROLE IN PROJECT: Capa de visualización del bot conversacional. Es invocado
                 por chart_coordinator.py DESPUÉS de que el engine retorna
                 su respuesta, nunca directamente desde la UI.
KEY CLASSES/FUNCTIONS: ChartBuilder, ChartBuilder.detect_chart_type() → str|None,
                       ChartBuilder.build() → go.Figure|None,
                       CHART_TYPE_KEYWORDS (constante dict)
DEPENDENCIES: Ninguna interna. Externas: plotly, pandas.
AI MAINTENANCE NOTES: Para añadir un nuevo tipo de gráfico, agrega sus keywords
                      a CHART_TYPE_KEYWORDS y un método _build_{tipo}() privado.
                      detect_chart_type() prioriza el intent del engine (LangGraph)
                      sobre el análisis de keywords cuando ambos están disponibles.
                      Todos los _build_*() retornan None si el df está vacío.
"""

from typing import Optional

import pandas as pd
import plotly.graph_objects as go

# ── CONSTANTS ───────────────────────────────────────────────────────────

WEEK_COLUMNS = ["L8W", "L7W", "L6W", "L5W", "L4W", "L3W", "L2W", "L1W", "L0W"]

CHART_TYPE_KEYWORDS = {
    "line": ["evolución", "tendencia", "semanas", "últimas", "histórico",
             "trend", "evolution", "over time", "L8W", "L7W"],
    "bar": ["compara", "comparación", "ranking", "top", "mayor", "menor",
            "mejor", "peor", "versus", "vs", "diferencia", "compare"],
    "scatter": ["correlación", "relación", "correlation", "vs", "contra"],
    "heatmap": ["mapa", "calor", "distribución", "matriz", "heatmap"],
}

INTENT_TO_CHART = {
    "trend": "line",
    "compare": "bar",
    "aggregate": "bar",
    "multivariable": "scatter",
    "filter": "bar",
    "inference": None,
}

RAPPI_COLORS = {
    "primary": "#FF441F",
    "secondary": "#1A1A2E",
    "positive": "#2ECC71",
    "negative": "#E74C3C",
    "neutral": "#95A5A6",
}

MAX_LINES = 10
MAX_BARS = 20


# ── MAIN CLASS ───────────────────────────────────────────────────────────


class ChartBuilder:
    """Construye figuras Plotly a partir de DataFrames y metadatos del engine."""

    def detect_chart_type(self, question: str, intent: Optional[str],
                          df: Optional[pd.DataFrame]) -> Optional[str]:
        """Determina qué tipo de gráfico aplica, o None si no corresponde."""
        if df is None or df.empty:
            return None

        # 1) Intent explícito de LangGraph
        if intent and intent in INTENT_TO_CHART:
            return INTENT_TO_CHART[intent]

        # 2) Keywords en la pregunta
        q_lower = question.lower()
        for chart_type, keywords in CHART_TYPE_KEYWORDS.items():
            if any(kw.lower() in q_lower for kw in keywords):
                return chart_type

        # 3) Estructura del df
        week_cols = [c for c in WEEK_COLUMNS if c in df.columns]
        if len(week_cols) >= 3:
            return "line"

        return "bar"

    def build(self, chart_type: str, df: pd.DataFrame,
              title: str = "", question: str = "") -> Optional[go.Figure]:
        """Dispatch al método _build_{chart_type}(). Retorna None si df vacío."""
        if df is None or df.empty:
            return None

        if not title:
            title = self._auto_title(question, chart_type)

        builder = getattr(self, f"_build_{chart_type}", None)
        if builder is None:
            return None
        return builder(df, title)

    # ── PRIVATE BUILDERS ─────────────────────────────────────────────────

    def _build_line(self, df: pd.DataFrame, title: str) -> Optional[go.Figure]:
        """Línea para tendencias temporales. Eje X: semanas."""
        week_cols = [c for c in WEEK_COLUMNS if c in df.columns]
        if not week_cols:
            return None

        numeric_week = df[week_cols].apply(pd.to_numeric, errors="coerce")
        if numeric_week.isna().all().all():
            return None

        label_col = next((c for c in ["ZONE", "METRIC", "CITY"] if c in df.columns), None)
        plot_df = df.head(MAX_LINES) if len(df) > MAX_LINES else df

        fig = go.Figure()
        for i, (_, row) in enumerate(plot_df.iterrows()):
            name = str(row[label_col]) if label_col else f"Serie {i+1}"
            fig.add_trace(go.Scatter(
                x=week_cols, y=[pd.to_numeric(row[c], errors="coerce") for c in week_cols],
                mode="lines+markers", name=name,
            ))

        fig.update_layout(title=title, xaxis_title="Semana", yaxis_title="Valor",
                          template="plotly_white")
        return fig

    def _build_bar(self, df: pd.DataFrame, title: str) -> Optional[go.Figure]:
        """Barras horizontales para comparaciones y rankings."""
        label_col = next((c for c in ["ZONE", "METRIC", "CITY", "COUNTRY"] if c in df.columns), None)
        num_cols = df.select_dtypes(include="number").columns.tolist()
        if not num_cols:
            return None

        value_col = num_cols[0]
        plot_df = df.nlargest(MAX_BARS, value_col) if len(df) > MAX_BARS else df
        plot_df = plot_df.sort_values(value_col, ascending=True)

        labels = plot_df[label_col].astype(str) if label_col else plot_df.index.astype(str)
        values = plot_df[value_col]

        colors = [RAPPI_COLORS["positive"] if v >= 0 else RAPPI_COLORS["negative"]
                  for v in values] if "TREND" in value_col.upper() else [RAPPI_COLORS["primary"]] * len(values)

        fig = go.Figure(go.Bar(
            x=values, y=labels, orientation="h",
            marker_color=colors, text=[f"{v:.2f}" for v in values], textposition="outside",
        ))
        fig.update_layout(title=title, template="plotly_white", yaxis=dict(automargin=True))
        return fig

    def _build_scatter(self, df: pd.DataFrame, title: str) -> Optional[go.Figure]:
        """Scatter plot para correlaciones. Requiere 2+ columnas numéricas."""
        num_cols = df.select_dtypes(include="number").columns.tolist()
        if len(num_cols) < 2 or len(df) < 3:
            return None

        x_col, y_col = num_cols[0], num_cols[1]
        label_col = next((c for c in ["ZONE", "METRIC"] if c in df.columns), None)
        text = df[label_col].astype(str) if label_col else None

        fig = go.Figure(go.Scatter(
            x=df[x_col], y=df[y_col], mode="markers+text",
            text=text, textposition="top center",
            marker=dict(size=10, color=RAPPI_COLORS["primary"]),
        ))
        fig.update_layout(title=title, xaxis_title=x_col, yaxis_title=y_col,
                          template="plotly_white")
        return fig

    def _build_heatmap(self, df: pd.DataFrame, title: str) -> Optional[go.Figure]:
        """Heatmap para matrices de correlación o distribuciones."""
        num_df = df.select_dtypes(include="number")
        if num_df.shape[0] < 2 or num_df.shape[1] < 2:
            return None

        label_col = next((c for c in ["ZONE", "METRIC"] if c in df.columns), None)
        y_labels = df[label_col].astype(str).tolist() if label_col else None

        fig = go.Figure(go.Heatmap(
            z=num_df.values, x=num_df.columns.tolist(), y=y_labels,
            colorscale="RdYlGn",
        ))
        fig.update_layout(title=title, template="plotly_white")
        return fig

    # ── HELPERS ──────────────────────────────────────────────────────────

    def _auto_title(self, question: str, chart_type: str) -> str:
        """Genera título legible desde la pregunta."""
        if not question:
            return f"Gráfico ({chart_type})"
        clean = question.strip().rstrip("?").strip()
        if len(clean) > 60:
            clean = clean[:57] + "..."
        return clean
