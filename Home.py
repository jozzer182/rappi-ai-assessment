from dotenv import load_dotenv
load_dotenv()  # loads .env in local dev; no-op in Docker (env vars already set)

import streamlit as st

# ── Page config ──────────────────────────────────────────────────────────────
st.set_page_config(
    page_title="Rappi AI Engineer — Evaluación Técnica",
    page_icon="🧠",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ── Animated emoji helper ────────────────────────────────────────────────────
def _e(code: str, size: str = "1.2em") -> str:
    """Return an <img> tag for a Noto Animated Emoji."""
    return (
        f'<img src="https://fonts.gstatic.com/s/e/notoemoji/latest/{code}/512.webp"'
        f' style="height:{size};vertical-align:middle;margin-right:4px" alt="emoji">'
    )

# ── Design tokens ────────────────────────────────────────────────────────────
ORANGE = "#FF441F"
BG = "#FFFFFF"
BG_CARD = "#F7F7F8"
TEXT = "#1A1A2E"
TEXT_SUB = "#6B7280"
BORDER = "#E5E7EB"

# ── Global CSS ───────────────────────────────────────────────────────────────
_CSS = """
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

html, body, [class*="css"] {{
    font-family: 'Inter', sans-serif;
}}

/* ── Hide sidebar & toggle ──────────────────────────────────────────── */
section[data-testid="stSidebar"] {{ display: none; }}
button[data-testid="stSidebarCollapsedControl"] {{ display: none; }}

/* ── Reduce Streamlit top padding ───────────────────────────────────── */
header[data-testid="stHeader"] {{ height: 0; min-height: 0; padding: 0; }}
.block-container {{ padding-top: 1rem !important; }}

/* ── Top bar ───────────────────────────────────────────────────────── */
.top-bar {{
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 0;
    margin-bottom: 0.8rem;
    border-bottom: 1px solid {border};
}}
.top-bar .brand {{ font-size: 1.1rem; font-weight: 800; color: {orange}; letter-spacing: -0.3px; }}
.top-bar .nav {{ display: flex; align-items: center; gap: 0.3rem; }}
.top-bar .nav a {{ font-size: 0.82rem; color: {text_sub}; text-decoration: none; font-weight: 500;
    padding: 0.25rem 0.7rem; border-radius: 6px; transition: all 0.15s; }}
.top-bar .nav a:hover {{ background-color: {bg_card}; color: {text}; }}
.top-bar .nav a.active {{ background-color: rgba(255,68,31,0.08); color: {orange}; font-weight: 600; }}
.top-bar .candidate {{ font-size: 0.78rem; color: {text_sub}; font-weight: 500; }}
.top-bar .candidate strong {{ color: {text}; font-weight: 600; }}
/* ── Hero header ────────────────────────────────────────────────────── */
.hero-header {{
    background-color: {bg_card};
    border: 1px solid {border};
    border-radius: 12px;
    padding: 2.5rem 2.5rem;
    margin-bottom: 2.5rem;
    border-left: 4px solid {orange};
}}
.hero-header h1 {{
    color: {text};
    font-size: 2rem;
    font-weight: 800;
    margin: 0 0 0.5rem 0;
    letter-spacing: -0.5px;
}}
.hero-header .accent {{
    color: {orange};
}}
.hero-header p {{
    color: {text_sub};
    font-size: 1.05rem;
    margin: 0;
    line-height: 1.65;
}}

/* ── Case cards ─────────────────────────────────────────────────────── */
.case-card {{
    background-color: {bg_card};
    border: 1px solid {border};
    border-radius: 12px;
    padding: 2rem 1.8rem;
    height: 100%;
    transition: border-color 0.2s ease;
}}
.case-card:hover {{
    border-color: {orange};
}}
.case-card h3 {{
    color: {text};
    font-size: 1.25rem;
    font-weight: 700;
    margin: 0 0 0.75rem 0;
}}
.case-card p {{
    color: {text_sub};
    font-size: 0.93rem;
    line-height: 1.6;
    margin: 0 0 1rem 0;
}}
.case-card .tag {{
    display: inline-block;
    background-color: rgba(255, 68, 31, 0.08);
    color: {orange};
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.78rem;
    font-weight: 600;
    margin-right: 6px;
    margin-bottom: 6px;
}}

/* ── Divider ─────────────────────────────────────────────────────────── */
.styled-divider {{
    border: none;
    height: 1px;
    background-color: {border};
    margin: 2.5rem 0;
}}

/* ── Footer ──────────────────────────────────────────────────────────── */
.footer {{
    text-align: center;
    color: {text_sub};
    font-size: 0.82rem;
    padding: 1rem 0 1rem 0;
}}
.footer a {{
    color: {orange};
    text-decoration: none;
    font-weight: 600;
}}
</style>
""".format(
    orange=ORANGE, bg=BG, bg_card=BG_CARD, text=TEXT,
    text_sub=TEXT_SUB, border=BORDER,
)

st.markdown(_CSS, unsafe_allow_html=True)


# ── Top bar (branding + candidate) ───────────────────────────────────────────

st.markdown(
    '<div class="top-bar">'
    '<div style="display:flex;align-items:center;gap:1.2rem;">'
    '<span class="brand">RAPPI AI</span>'
    '<nav class="nav">'
    '<a href="/" target="_self" class="active">Inicio</a>'
    '<a href="/Case_1_Intelligent_Analysis" target="_self">Caso 1</a>'
    '<a href="/Case_2_Competitive_Intelligence" target="_self">Caso 2</a>'
    '</nav></div>'
    '<div class="candidate">Candidato: <strong>José Zarabanda</strong></div>'
    '</div>', unsafe_allow_html=True,
)


# ── Hero header ──────────────────────────────────────────────────────────────
st.markdown(
    """
    <div class="hero-header">
        <h1>Rappi <span class="accent">AI Engineer</span></h1>
        <p>
            Evaluación Técnica — Demostración de capacidades de ingeniería de IA
            de extremo a extremo a través de dos casos de negocio reales que abarcan
            analítica conversacional e inteligencia competitiva.
        </p>
    </div>
    """,
    unsafe_allow_html=True,
)


# ── Case cards ───────────────────────────────────────────────────────────────
E_CHART = _e("1f4ca")
E_SEARCH = _e("1f50d")

col1, col2 = st.columns(2, gap="large")

with col1:
    st.markdown(
        '<div class="case-card">'
        f'<h3>{E_CHART} Caso 1 — Análisis Inteligente</h3>'
        '<p>Bot conversacional que permite a los analistas consultar '
        'datasets estructurados usando lenguaje natural. Impulsado por '
        'los motores PandasAI y LangGraph con generación automática '
        'de insights.</p>'
        '<div>'
        '<span class="tag">IA Conversacional</span>'
        '<span class="tag">PandasAI</span>'
        '<span class="tag">LangGraph</span>'
        '<span class="tag">Análisis de Datos</span>'
        '</div></div>',
        unsafe_allow_html=True,
    )
    st.page_link("pages/1_Case_1_Intelligent_Analysis.py", label="**→ Abrir Caso 1**", icon="📊")

with col2:
    st.markdown(
        '<div class="case-card">'
        f'<h3>{E_SEARCH} Caso 2 — Inteligencia Competitiva</h3>'
        '<p>Pipeline de web scraping y dashboard analítico para '
        'extraer insights competitivos de fuentes públicas, '
        'entregando recomendaciones estratégicas accionables.</p>'
        '<div>'
        '<span class="tag">Web Scraping</span>'
        '<span class="tag">Dashboard</span>'
        '<span class="tag">Análisis Competitivo</span>'
        '<span class="tag">Insights</span>'
        '</div></div>',
        unsafe_allow_html=True,
    )
    st.page_link("pages/2_Case_2_Competitive_Intelligence.py", label="**→ Abrir Caso 2**", icon="🔍")


# ── Footer ───────────────────────────────────────────────────────────────────
st.markdown('<hr class="styled-divider">', unsafe_allow_html=True)
st.markdown(
    """
    <div class="footer">
        Hecho por <a href="#">José Zarabanda</a> · Rappi AI Engineer Assessment · 2026
    </div>
    """,
    unsafe_allow_html=True,
)
