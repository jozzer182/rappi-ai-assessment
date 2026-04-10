"""
FILE: 1_Case_1_Intelligent_Analysis.py
PURPOSE: Página principal de Streamlit para Case 1. Gestiona session_state,
         carga de engines, y coordina los 3 tabs.
ROLE IN PROJECT: Entry point de la UI del Case 1. Delega renderizado a
                 ui_components.py y lógica a los engines.
KEY CLASSES/FUNCTIONS: load_data(), load_engine(), handle_user_input()
DEPENDENCIES: ui_components.py, data_loader.py, pandasai_engine.py,
              langgraph_engine.py, insights_reporter.py
AI MAINTENANCE NOTES: Todo el estado vive en st.session_state.
                      load_data() y load_engine() usan @st.cache_resource.
                      Si cambia el contrato de ask() en los engines,
                      actualizar handle_user_input() aquí.
                      ACTUALIZACIÓN: ChartCoordinator se instancia en
                      session_state['chart_coordinator'] y se pasa a
                      render_chat_message(). handle_user_input() enriquece la
                      respuesta del engine con enrich_response() antes de guardar
                      en session_state. plotly_fig se elimina del dict antes de
                      guardar (no serializable); se reconstruye desde chart_data
                      cuando la UI necesita renderizar.
"""

import os
import sys

from dotenv import load_dotenv

# ── Ensure project root is in sys.path for case_1_operations imports ─────────
# Local: pages/ is inside rappi-ai-bot/ → ../.. reaches project root
# Docker: pages/ is inside /app/        → ..    reaches /app/ (the root)
_PAGES_DIR = os.path.dirname(__file__)
_LOCAL_ROOT = os.path.abspath(os.path.join(_PAGES_DIR, "..", ".."))
_DOCKER_ROOT = os.path.abspath(os.path.join(_PAGES_DIR, ".."))

# Pick whichever root actually contains case_1_operations/
if os.path.isdir(os.path.join(_LOCAL_ROOT, "case_1_operations")):
    _PROJECT_ROOT = _LOCAL_ROOT
else:
    _PROJECT_ROOT = _DOCKER_ROOT

if _PROJECT_ROOT not in sys.path:
    sys.path.insert(0, _PROJECT_ROOT)

# Load .env from project root (local dev); no-op in Docker
load_dotenv(os.path.join(_PROJECT_ROOT, ".env"))

import streamlit as st
import pandas as pd

from case_1_operations.src import DataLoader, find_excel_path, PandasAIEngine, LangGraphEngine
from case_1_operations.src.chart_coordinator import ChartCoordinator
from case_1_operations.src.export_manager import ExportManager
from case_1_operations.src.insights_reporter import InsightsReporter
from case_1_operations.src.ui_components import (
    render_chat_message,
    render_engine_sidebar,
    render_insights_report,
    render_suggestions_buttons,
)

# ── Page config ──────────────────────────────────────────────────────────────
st.set_page_config(
    page_title="Caso 1 — Análisis Inteligente",
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ── Animated emoji helper ────────────────────────────────────────────
def _e(code: str, size: str = "1.2em") -> str:
    return (
        f'<img src="https://fonts.gstatic.com/s/e/notoemoji/latest/{code}/512.webp"'
        f' style="height:{size};vertical-align:middle;margin-right:4px" alt="emoji">'
    )

# ── Design tokens ────────────────────────────────────────────────────────────
ORANGE = "#FF441F"
BG_CARD = "#F7F7F8"
TEXT = "#1A1A2E"
TEXT_SUB = "#6B7280"
BORDER = "#E5E7EB"

# ── Global CSS ───────────────────────────────────────────────────────────────
_CSS = """
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
html, body, [class*="css"] {{ font-family: 'Inter', sans-serif; }}
/* Hide sidebar & toggle */
section[data-testid="stSidebar"] {{ display: none; }}
button[data-testid="stSidebarCollapsedControl"] {{ display: none; }}
/* Reduce Streamlit top padding */
header[data-testid="stHeader"] {{ height: 0; min-height: 0; padding: 0; }}
.block-container {{ padding-top: 1rem !important; }}
/* Top bar */
.top-bar {{ display: flex; align-items: center; justify-content: space-between;
    padding: 0.5rem 0; margin-bottom: 0.8rem; border-bottom: 1px solid {border}; }}
.top-bar .brand {{ font-size: 1.1rem; font-weight: 800; color: {orange}; letter-spacing: -0.3px; }}
.top-bar .nav {{ display: flex; align-items: center; gap: 0.3rem; }}
.top-bar .nav a {{ font-size: 0.82rem; color: {text_sub}; text-decoration: none; font-weight: 500;
    padding: 0.25rem 0.7rem; border-radius: 6px; transition: all 0.15s; }}
.top-bar .nav a:hover {{ background-color: {bg_card}; color: {text}; }}
.top-bar .nav a.active {{ background-color: rgba(255,68,31,0.08); color: {orange}; font-weight: 600; }}
.top-bar .candidate {{ font-size: 0.78rem; color: {text_sub}; font-weight: 500; }}
.top-bar .candidate strong {{ color: {text}; font-weight: 600; }}
.page-header {{ background-color: {bg_card}; border: 1px solid {border}; border-radius: 12px;
    padding: 2rem; margin-bottom: 2rem; border-left: 4px solid {orange}; }}
.page-header h1 {{ color: {text}; font-size: 1.6rem; font-weight: 800; margin: 0 0 0.3rem 0; }}
.page-header .accent {{ color: {orange}; }}
.page-header p {{ color: {text_sub}; font-size: 0.93rem; margin: 0; }}
.context-section {{ background-color: {bg_card}; border: 1px solid {border}; border-radius: 10px;
    padding: 1.8rem; line-height: 1.7; }}
.context-section h4 {{ color: {text}; font-weight: 700; font-size: 1.05rem; margin: 0 0 0.6rem 0; }}
.context-section p, .context-section li {{ color: {text_sub}; font-size: 0.93rem; }}
.context-section strong {{ color: {text}; }}
.stTabs [data-baseweb="tab-list"] {{ gap: 4px; border-bottom: 2px solid {border}; }}
.stTabs [data-baseweb="tab"] {{ font-weight: 600; font-size: 0.9rem; color: {text_sub};
    padding: 0.6rem 1rem; border-bottom: 2px solid transparent; margin-bottom: -2px; }}
.stTabs [aria-selected="true"] {{ color: {orange} !important; border-bottom-color: {orange} !important; }}
div[data-testid="stChatMessage"] {{ border-radius: 10px; }}
</style>
""".format(orange=ORANGE, bg_card=BG_CARD, text=TEXT, text_sub=TEXT_SUB, border=BORDER)

st.markdown(_CSS, unsafe_allow_html=True)


# ── SESSION STATE SETUP ──────────────────────────────────────────────

for key, default in [("messages", []), ("engine_name", "langgraph"), ("active_report", None)]:
    if key not in st.session_state:
        st.session_state[key] = default

if "chart_coordinator" not in st.session_state:
    st.session_state["chart_coordinator"] = ChartCoordinator()


# ── CACHED LOADERS ───────────────────────────────────────────────────


@st.cache_resource
def load_data() -> DataLoader:
    data_dir = os.path.join(_PROJECT_ROOT, "case_1_operations", "data")
    try:
        path = find_excel_path(data_dir)
        return DataLoader(path)
    except FileNotFoundError:
        st.error(f"Excel not found in {data_dir}. Ensure .xlsx is present.")
        st.stop()


@st.cache_resource
def load_engine(engine_name: str, _data_loader: DataLoader):
    try:
        if engine_name == "langgraph":
            return LangGraphEngine(_data_loader)
        return PandasAIEngine(_data_loader)
    except EnvironmentError as e:
        st.error(str(e))
        st.stop()


# ── EVENT HANDLERS ───────────────────────────────────────────────────


def _build_report_summary_for_pdf(report: dict) -> str:
    """Construye string resumen del reporte para incluir en el PDF ejecutivo."""
    lines = ["## Resumen Ejecutivo\n"]

    summary = report.get("summary", {})
    lines.append(f"Período: {summary.get('report_period', 'N/A')}")
    lines.append(f"Zonas analizadas: {summary.get('total_zones', 0)}")
    lines.append(f"Anomalías detectadas: {summary.get('anomalies_detected', 0)}")
    lines.append(f"Tendencias preocupantes: {summary.get('concerning_trends', 0)}\n")

    anomalies = report.get("anomalies", [])
    if anomalies:
        lines.append("## Top 5 Anomalías")
        for a in anomalies[:5]:
            lines.append(f"- {a.get('zone','')}: {a.get('metric','')} "
                         f"({a.get('direction','')}, {a.get('change_pct',0):.1f}%)")
        lines.append("")

    trends = report.get("concerning_trends", {})
    deteriorating = trends.get("deteriorating", []) if isinstance(trends, dict) else []
    if deteriorating:
        lines.append("## Top 3 Tendencias Preocupantes")
        for t in deteriorating[:3]:
            vals = " → ".join(f"{v:.3f}" for v in t.get("values", []))
            lines.append(f"- {t.get('zone','')}: {t.get('metric','')} ({vals})")
        lines.append("")

    opps = report.get("opportunities", [])
    if opps:
        lines.append("## Top 3 Oportunidades")
        for o in opps[:3]:
            lines.append(f"- **{o.get('title','')}**: {o.get('recommendation','')}")

    return "\n".join(lines)


def handle_user_input(question: str, engine, messages: list) -> None:
    messages.append({"role": "user", "content": question})
    with st.chat_message("user"):
        st.markdown(question)

    with st.spinner("Analizando…"):
        result = engine.ask(question)

    # Enrich with visualization and export data
    coordinator = st.session_state["chart_coordinator"]
    result = coordinator.enrich_response(result, question)
    result["question"] = question

    if result["success"]:
        msg = {
            "role": "assistant",
            "content": result.get("answer", ""),
            "data": result.get("data"),
            "chart_data": result.get("chart_data"),
            "export_csv": result.get("export_csv", b""),
            "question": question,
            "engine": st.session_state.get("engine_name", ""),
        }
        followups = result.get("suggested_followups", [])
        if followups:
            msg["suggested_followups"] = followups
        # plotly_fig not serializable — drop before storing
        msg.pop("plotly_fig", None)
        messages.append(msg)
        render_chat_message(msg, coordinator)
    else:
        error_msg = result.get("error", "Unknown error")
        st.error(error_msg)
        messages.append({"role": "assistant", "content": f"Error: {error_msg}"})


def handle_engine_change(new_engine_name: str) -> None:
    st.session_state["engine_name"] = new_engine_name
    st.session_state["messages"] = []
    engine = load_engine(new_engine_name, load_data())
    if hasattr(engine, "clear_memory"):
        engine.clear_memory()


def handle_suggestion_click(suggestion_text: str) -> None:
    st.session_state["_pending_question"] = suggestion_text


# ── LOAD DATA & ENGINE ──────────────────────────────────────────────

data_loader = load_data()
engine = load_engine(st.session_state["engine_name"], data_loader)


# ── Top bar (branding + candidate) ───────────────────────────────────

st.markdown(
    '<div class="top-bar">'
    '<div style="display:flex;align-items:center;gap:1.2rem;">'
    '<span class="brand">RAPPI AI</span>'
    '<nav class="nav">'
    '<a href="/" target="_self">Inicio</a>'
    '<a href="/Case_1_Intelligent_Analysis" target="_self" class="active">Caso 1</a>'
    '<a href="/Case_2_Competitive_Intelligence" target="_self">Caso 2</a>'
    '</nav></div>'
    '<div class="candidate">Candidato: <strong>José Zarabanda</strong></div>'
    '</div>', unsafe_allow_html=True,
)

# ── Page header ──────────────────────────────────────────────────────

st.markdown(
    '<div class="page-header">'
    f'<h1>{_e("1f4ca","1.4em")} Caso 1 — <span class="accent">Análisis Inteligente</span></h1>'
    '<p>Analítica conversacional impulsada por IA — consulta tus datos usando lenguaje natural</p>'
    '</div>', unsafe_allow_html=True,
)


# ── Tabs ─────────────────────────────────────────────────────────────

tab_context, tab_bot, tab_insights = st.tabs(
    ["Contexto del Problema", "Bot Conversacional", "Insights Automáticos"]
)

# ── Tab 1: Problem Context ───────────────────────────────────────────
with tab_context:
    _ctx = (
        '<div class="context-section">'
        f'<h4>{_e("1f3af")} Problema de Negocio</h4>'
        '<p>El equipo de operaciones de Rappi genera volúmenes masivos de datos '
        'estructurados diariamente — desde métricas de pedidos y tiempos de entrega '
        'hasta puntuaciones de satisfacción del cliente e indicadores de rendimiento '
        'de conductores. Los analistas actualmente dependen de consultas SQL manuales '
        'y dashboards estáticos, creando cuellos de botella en la toma de decisiones.</p>'
        f'<h4>{_e("1f4a1")} Solución Propuesta</h4>'
        '<p>Construir un <strong>asistente de IA conversacional</strong> que '
        'permita a stakeholders no técnicos interactuar con datasets '
        'estructurados usando lenguaje natural. El sistema aprovecha dos '
        'motores intercambiables:</p>'
        '<ul>'
        '<li><strong>Motor PandasAI</strong> — Manipulación directa de '
        'dataframes con código Python/Pandas generado por LLM.</li>'
        '<li><strong>Motor LangGraph</strong> — Un grafo multi-agente '
        'con estado que planifica consultas, las ejecuta y valida '
        'los resultados antes de responder.</li>'
        '</ul>'
        f'<h4>{_e("1f4c8")} Impacto Esperado</h4>'
        '<p>Reducir el tiempo promedio de obtención de insights de horas a segundos, '
        'empoderar a usuarios de negocio con analítica de autoservicio, y descubrir '
        'patrones y anomalías automatizados que las herramientas tradicionales no detectan.</p>'
        '</div>'
    )
    st.markdown(_ctx, unsafe_allow_html=True)

    # ── Download buttons for original documents ──────────────────────────
    st.markdown(
        f"<p style='font-size:0.78rem;color:{TEXT_SUB};margin:1.2rem 0 0.5rem;"
        "text-transform:uppercase;letter-spacing:1px;font-weight:600;'>"
        "⬇ DOCUMENTOS ORIGINALES</p>",
        unsafe_allow_html=True,
    )
    dl1, dl2, _ = st.columns([1, 1, 2])
    _docx_path = os.path.join(_PROJECT_ROOT, "docs", "caso_tecnico_1.docx")
    _xlsx_path = os.path.join(
        _PROJECT_ROOT, "case_1_operations", "data",
        "Sistema de Análisis Inteligente para Operaciones Rappi - Dummy Data (2).xlsx",
    )
    with dl1:
        if os.path.isfile(_docx_path):
            with open(_docx_path, "rb") as f:
                st.download_button(
                    "📄 Caso Técnico 1 (.docx)",
                    data=f,
                    file_name="Caso Técnico 1 - Análisis Inteligente Rappi.docx",
                    mime="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    use_container_width=True,
                )
    with dl2:
        if os.path.isfile(_xlsx_path):
            with open(_xlsx_path, "rb") as f:
                st.download_button(
                    "📊 Dataset Original (.xlsx)",
                    data=f,
                    file_name="Rappi Operaciones - Dummy Data.xlsx",
                    mime="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    use_container_width=True,
                )
with tab_bot:
    # Engine selector + clear button inline
    col_engine, col_clear = st.columns([3, 1])
    with col_engine:
        engine_options = ["Motor LangGraph", "Motor PandasAI"]
        current_idx = 0 if st.session_state["engine_name"] == "langgraph" else 1
        choice = st.selectbox(
            "Motor de Análisis", engine_options, index=current_idx,
            label_visibility="collapsed",
        )
        new_engine = "langgraph" if choice == "Motor LangGraph" else "pandasai"
        if new_engine != st.session_state["engine_name"]:
            handle_engine_change(new_engine)
            st.rerun()
    with col_clear:
        if st.button("🗑️ Limpiar", use_container_width=True):
            handle_engine_change(st.session_state["engine_name"])
            st.rerun()

    # Suggestions as compact buttons
    st.markdown(
        f"<p style='font-size:0.72rem;color:{TEXT_SUB};margin:0.5rem 0 0.3rem;"
        "text-transform:uppercase;letter-spacing:1px;font-weight:600;'>Sugerencias</p>",
        unsafe_allow_html=True,
    )
    render_suggestions_buttons(engine.get_suggestions(), handle_suggestion_click)

    st.markdown(f"<hr style='border-color:{BORDER};margin:0.5rem 0 1rem;'>", unsafe_allow_html=True)

    for msg in st.session_state["messages"]:
        render_chat_message(msg, st.session_state["chart_coordinator"])

    pending = st.session_state.pop("_pending_question", None)
    if pending:
        handle_user_input(pending, engine, st.session_state["messages"])

    if prompt := st.chat_input("Haz una pregunta sobre tus datos…"):
        handle_user_input(prompt, engine, st.session_state["messages"])

# ── Tab 3: Automated Insights ────────────────────────────────────────
with tab_insights:
    c1, c2 = st.columns([1, 1])
    with c1:
        generate = st.button("📊 Generar Reporte de Insights", type="primary")
    with c2:
        regenerate = st.button("🔄 Regenerar Reporte")

    if generate or regenerate:
        st.session_state["active_report"] = None
        with st.spinner("Calculando insights y generando oportunidades de IA (15-30s)…"):
            try:
                reporter = InsightsReporter(data_loader)
                st.session_state["active_report"] = reporter.generate_report()
            except EnvironmentError as e:
                st.error(str(e))
            except Exception as e:
                st.error(f"Error al generar el reporte: {e}")

    report = st.session_state.get("active_report")
    if report:
        render_insights_report(report)

        # ── Export section for insights report ───────────────────────
        st.divider()
        st.caption("Exportar reporte completo")
        col1, col2, _ = st.columns([1, 1, 4])

        with col1:
            if report.get("anomalies"):
                anomalies_df = pd.DataFrame(report["anomalies"])
                csv_bytes = ExportManager.to_csv(anomalies_df, "anomalias")
                st.download_button(
                    "⬇ Anomalías CSV",
                    data=csv_bytes,
                    file_name="rappi_anomalias.csv",
                    mime="text/csv",
                    key="export_anomalies_csv",
                )

        with col2:
            pdf_report_key = "pdf_report_requested"
            if st.button("⬇ Reporte PDF", key="pdf_report_btn"):
                st.session_state[pdf_report_key] = True

            if st.session_state.get(pdf_report_key, False):
                with st.spinner("Generando PDF del reporte..."):
                    report_summary = _build_report_summary_for_pdf(report)
                    pdf_bytes = ExportManager.to_pdf(
                        answer=report_summary,
                        df=pd.DataFrame(report["anomalies"]) if report.get("anomalies") else None,
                        fig=None,
                        question="Reporte de Insights Automáticos — Rappi Operations",
                        title="Rappi AI — Reporte Ejecutivo de Operaciones",
                    )
                st.download_button(
                    "📄 Descargar PDF",
                    data=pdf_bytes,
                    file_name="rappi_reporte_ejecutivo.pdf",
                    mime="application/pdf",
                    key="pdf_report_dl",
                )
    else:
        st.info("📋 Haz clic en 'Generar Reporte de Insights' para crear un análisis completo.")
