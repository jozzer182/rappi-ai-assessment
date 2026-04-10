"""
FILE: ui_components.py
PURPOSE: Componentes reutilizables de Streamlit para la página de Case 1.
         Cada función renderiza una sección específica sin manejar session_state.
ROLE IN PROJECT: Capa de presentación. Importada por
                 pages/1_Case_1_Intelligent_Analysis.py para mantenerlo pequeño.
KEY CLASSES/FUNCTIONS: render_chat_message(), render_engine_sidebar(),
                       render_insights_report(), render_suggestions_buttons()
DEPENDENCIES: Ninguna interna. Externas: streamlit, plotly.
AI MAINTENANCE NOTES: Ninguna función maneja session_state directamente.
                      Reciben datos como parámetros y llaman callbacks.
                      Si cambia el schema del reporte en insights_reporter.py,
                      actualizar render_insights_report() aquí.
                      ACTUALIZACIÓN: render_chat_message() ahora recibe chart_coordinator
                      como segundo parámetro opcional. Si no se pasa, los gráficos y
                      exportaciones no se muestran (graceful degradation). El PDF usa
                      patrón de dos pasos por limitación de st.download_button.
                      Gráficos Plotly se reconstruyen desde chart_data bajo demanda;
                      plotly_fig no se persiste en session_state.
"""

import streamlit as st
import plotly.express as px
import plotly.graph_objects as go
import pandas as pd

from .ui_export_components import render_chart_section, render_export_buttons


# ── DESIGN TOKENS ───────────────────────────────────────────────────

ORANGE = "#FF441F"
TEXT_SUB = "#6B7280"
MAX_TABLE_ROWS = 20
MAX_ANSWER_CHARS = 2000


# ── CHAT COMPONENTS ─────────────────────────────────────────────────


def render_chat_message(message: dict, chart_coordinator=None) -> None:
    """Renderiza un mensaje del chat con datos, charts y botones de exportación."""
    with st.chat_message(message["role"]):
        if message["role"] == "user":
            st.markdown(message["content"])
            return

        answer = message.get("content", "")
        if len(answer) > MAX_ANSWER_CHARS:
            st.markdown(answer[:MAX_ANSWER_CHARS] + "…")
            with st.expander("Ver respuesta completa"):
                st.markdown(answer)
        else:
            st.markdown(answer)

        data = message.get("data")
        if data is not None and isinstance(data, pd.DataFrame) and not data.empty:
            if len(data) > MAX_TABLE_ROWS:
                st.dataframe(data.head(MAX_TABLE_ROWS), use_container_width=True)
                st.caption(f"Mostrando {MAX_TABLE_ROWS} de {len(data)} filas")
            else:
                st.dataframe(data, use_container_width=True)

        # Chart + export via ChartCoordinator (graceful degradation)
        if chart_coordinator is not None:
            render_chart_section(message, chart_coordinator)
            render_export_buttons(message, chart_coordinator)
        else:
            # Fallback: render legacy chart_data without coordinator
            chart_data = message.get("chart_data")
            if chart_data and isinstance(chart_data, dict):
                _render_chart(chart_data)


def _render_chart(chart_data: dict) -> None:
    """Renderiza chart_data del LangGraph engine con plotly."""
    labels = chart_data.get("labels", [])
    values = chart_data.get("values", [])
    chart_type = chart_data.get("type", "bar")
    title = chart_data.get("title", "")

    if not labels or not values:
        return

    df = pd.DataFrame({"label": labels, "value": values})
    if chart_type == "line":
        fig = px.line(df, x="label", y="value", title=title, markers=True)
    else:
        fig = px.bar(df, x="label", y="value", title=title)

    fig.update_layout(xaxis_title="", yaxis_title="", height=350)
    fig.update_traces(marker_color=ORANGE)
    st.plotly_chart(fig, use_container_width=True)


def render_suggestions_buttons(suggestions: list, on_click_callback) -> None:
    """6 botones de sugerencias. Al click llama on_click_callback(text)."""
    cols = st.columns(3)
    for i, suggestion in enumerate(suggestions[:6]):
        with cols[i % 3]:
            if st.button(suggestion, key=f"sug_{i}", use_container_width=True):
                on_click_callback(suggestion)


# ── ENGINE SIDEBAR ──────────────────────────────────────────────────


def render_engine_sidebar(selected_engine: str, on_change_callback) -> str:
    """Selector de engine en sidebar + botón clear. Retorna engine seleccionado."""
    options = ["PandasAI Engine", "LangGraph Engine"]
    idx = 0 if selected_engine == "pandasai" else 1

    st.markdown(
        f"<p style='font-size:0.72rem; color:{TEXT_SUB}; margin:0 0 0.4rem 0; "
        "text-transform:uppercase; letter-spacing:1px; font-weight:600;'>Engine</p>",
        unsafe_allow_html=True,
    )
    choice = st.selectbox("Engine", options, index=idx, label_visibility="collapsed")

    new_engine = "pandasai" if choice == "PandasAI Engine" else "langgraph"
    if new_engine != selected_engine:
        on_change_callback(new_engine)

    st.markdown(
        f"<p style='font-size:0.82rem; margin:0.6rem 0 0.3rem;'>"
        f"Active: <strong style='color:{ORANGE};'>{choice}</strong></p>",
        unsafe_allow_html=True,
    )

    if st.button("🗑️ Clear conversation", use_container_width=True):
        on_change_callback(new_engine)

    return new_engine


# ── INSIGHTS REPORT ─────────────────────────────────────────────────


def render_insights_report(report: dict) -> None:
    """Renderiza el reporte de insights con anomalías, tendencias, etc."""
    summary = report.get("summary", {})
    st.markdown(
        f"**Report period:** {summary.get('report_period', 'N/A')} · "
        f"**Zones:** {summary.get('total_zones', 0)} · "
        f"**Anomalies:** {summary.get('anomalies_detected', 0)} · "
        f"**Concerning trends:** {summary.get('concerning_trends', 0)}"
    )

    _render_anomalies(report.get("anomalies", []))
    _render_trends(report.get("concerning_trends", {}))
    _render_benchmarking(report.get("benchmarking", {}))
    _render_correlations(report.get("correlations", []))
    _render_opportunities(report)


def _render_anomalies(anomalies: list) -> None:
    if not anomalies:
        return
    st.subheader("📊 Anomalies (Week-over-Week)")
    df = pd.DataFrame(anomalies)
    fig = px.bar(
        df, x="change_pct", y="zone", color="direction",
        color_discrete_map={"up": "#22c55e", "down": "#ef4444"},
        orientation="h", hover_data=["metric", "country", "l1w", "l0w"],
        title="Top anomalies by % change (L1W → L0W)",
    )
    fig.update_layout(height=max(250, len(anomalies) * 35), yaxis_title="")
    st.plotly_chart(fig, use_container_width=True)


def _render_trends(trends: dict) -> None:
    deteriorating = trends.get("deteriorating", [])
    improving = trends.get("improving", [])
    if not deteriorating and not improving:
        return
    st.subheader("📉 Concerning Trends (3-week)")
    c1, c2 = st.columns(2)
    with c1:
        if deteriorating:
            st.markdown("**Deteriorating** 🔴")
            rows = [{"Zone": t["zone"], "Metric": t["metric"], "Country": t["country"],
                     "L2W→L1W→L0W": " → ".join(f"{v:.3f}" for v in t["values"])}
                    for t in deteriorating]
            st.dataframe(pd.DataFrame(rows), use_container_width=True, hide_index=True)
    with c2:
        if improving:
            st.markdown("**Improving** 🟢")
            rows = [{"Zone": t["zone"], "Metric": t["metric"], "Country": t["country"],
                     "L2W→L1W→L0W": " → ".join(f"{v:.3f}" for v in t["values"])}
                    for t in improving]
            st.dataframe(pd.DataFrame(rows), use_container_width=True, hide_index=True)


def _render_benchmarking(bench: dict) -> None:
    under = bench.get("underperformers", [])
    out = bench.get("outperformers", [])
    if not under and not out:
        return
    st.subheader("🏆 Benchmarking (Percentile within Group)")
    c1, c2 = st.columns(2)
    with c1:
        if under:
            st.markdown("**Underperformers** (≤P25)")
            st.dataframe(pd.DataFrame(under), use_container_width=True, hide_index=True)
    with c2:
        if out:
            st.markdown("**Outperformers** (≥P75)")
            st.dataframe(pd.DataFrame(out), use_container_width=True, hide_index=True)


def _render_correlations(correlations: list) -> None:
    if not correlations:
        return
    st.subheader("🔗 Metric Correlations")
    df = pd.DataFrame(correlations)
    fig = px.bar(
        df, x="correlation", y=df["metric_a"] + " vs " + df["metric_b"],
        orientation="h", color="correlation",
        color_continuous_scale=["#ef4444", "#f5f5f5", "#22c55e"],
        color_continuous_midpoint=0,
        title="Pearson correlation between metric pairs (WEEK_AVG)",
    )
    fig.update_layout(height=max(250, len(correlations) * 40), yaxis_title="")
    st.plotly_chart(fig, use_container_width=True)


def _render_opportunities(report: dict) -> None:
    opps = report.get("opportunities", [])
    opp_error = report.get("opportunities_error")
    st.subheader("💡 Business Opportunities (AI-generated)")
    if opp_error:
        st.warning(f"Could not generate AI opportunities: {opp_error}")
    if not opps:
        return
    for opp in opps:
        with st.container():
            st.success(f"**{opp.get('title', '')}**")
            st.markdown(
                f"**Finding:** {opp.get('finding', '')}\n\n"
                f"**Impact:** {opp.get('impact', '')}\n\n"
                f"**Recommendation:** {opp.get('recommendation', '')}"
            )
