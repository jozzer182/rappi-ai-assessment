import os
import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from pathlib import Path
from datetime import datetime, timedelta

# ── Page config ──────────────────────────────────────────────────────────────
st.set_page_config(
    page_title="Caso 2 — Dashboard Mejorado (Series de Tiempo)",
    page_icon="\U0001f4c8",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ── Design tokens (same as main dashboard) ───────────────────────────────────
ORANGE = "#FF441F"
BG_CARD = "#F7F7F8"
TEXT = "#1A1A2E"
TEXT_SUB = "#6B7280"
BORDER = "#E5E7EB"

PLATFORM_NAMES = {"didi_food": "DiDi Food", "rappi": "Rappi", "uber_eats": "Uber Eats"}
PLATFORM_COLORS = {"DiDi Food": "#FF6633", "Rappi": "#FF441F", "Uber Eats": "#06C167"}

_CSS = """
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
html, body, [class*="css"] {{ font-family: 'Inter', sans-serif; }}
section[data-testid="stSidebar"] {{ display: none; }}
button[data-testid="stSidebarCollapsedControl"] {{ display: none; }}
header[data-testid="stHeader"] {{ height: 0; min-height: 0; padding: 0; }}
.block-container {{ padding-top: 1rem !important; }}
.top-bar {{
    display: flex; align-items: center; justify-content: space-between;
    padding: 0.5rem 0; margin-bottom: 0.8rem; border-bottom: 1px solid {border};
}}
.top-bar .brand {{ font-size: 1.1rem; font-weight: 800; color: {orange}; }}
.top-bar .nav {{ display: flex; align-items: center; gap: 0.3rem; }}
.top-bar .nav a {{ font-size: 0.82rem; color: {text_sub}; text-decoration: none; font-weight: 500;
    padding: 0.25rem 0.7rem; border-radius: 6px; transition: all 0.15s; }}
.top-bar .nav a:hover {{ background-color: {bg_card}; color: {text}; }}
.top-bar .nav a.active {{ background-color: rgba(255,68,31,0.08); color: {orange}; font-weight: 600; }}
.top-bar .candidate {{ font-size: 0.78rem; color: {text_sub}; font-weight: 500; }}
.top-bar .candidate strong {{ color: {text}; font-weight: 600; }}
.page-header {{
    background-color: {bg_card}; border: 1px solid {border}; border-radius: 12px;
    padding: 2rem; margin-bottom: 2rem; border-left: 4px solid {orange};
}}
.page-header h1 {{ color: {text}; font-size: 1.6rem; font-weight: 800; margin: 0 0 0.3rem 0; }}
.page-header .accent {{ color: {orange}; }}
.page-header p {{ color: {text_sub}; font-size: 0.93rem; margin: 0; }}
.stTabs [data-baseweb="tab-list"] {{ gap: 4px; border-bottom: 2px solid {border}; }}
.stTabs [data-baseweb="tab"] {{
    font-weight: 600; font-size: 0.9rem; color: {text_sub}; border-radius: 0;
    padding: 0.6rem 1rem; border-bottom: 2px solid transparent; margin-bottom: -2px;
}}
.stTabs [aria-selected="true"] {{ color: {orange} !important; border-bottom-color: {orange} !important; }}
</style>
""".format(orange=ORANGE, bg_card=BG_CARD, text=TEXT, text_sub=TEXT_SUB, border=BORDER)

st.markdown(_CSS, unsafe_allow_html=True)

# ── Top bar ──────────────────────────────────────────────────────────────────
st.markdown(
    '<div class="top-bar">'
    '<div style="display:flex;align-items:center;gap:1.2rem;">'
    '<span class="brand">RAPPI AI</span>'
    '<nav class="nav">'
    '<a href="/" target="_self">Inicio</a>'
    '<a href="/Case_1_Intelligent_Analysis" target="_self">Caso 1</a>'
    '<a href="/Case_2_Competitive_Intelligence" target="_self">Caso 2</a>'
    '<a href="/Case_2_Time_Series_Dashboard" target="_self" class="active">Caso 2 Mejorado</a>'
    '</nav></div>'
    '<div class="candidate">Candidato: <strong>Jos\u00e9 Zarabanda</strong></div>'
    '</div>', unsafe_allow_html=True,
)

# ── Page header ──────────────────────────────────────────────────────────────
st.markdown(
    '<div class="page-header">'
    '<h1>\U0001f4c8 Caso 2 — <span class="accent">Dashboard Mejorado</span></h1>'
    '<p>An\u00e1lisis de series de tiempo: evoluci\u00f3n de precios, descuentos y disponibilidad</p>'
    '</div>',
    unsafe_allow_html=True,
)

# ── Resolve project root ────────────────────────────────────────────────────
_PAGES_DIR = os.path.dirname(__file__)
_LOCAL_ROOT = os.path.abspath(os.path.join(_PAGES_DIR, "..", ".."))
_DOCKER_ROOT = os.path.abspath(os.path.join(_PAGES_DIR, ".."))
_PROJECT_ROOT = _LOCAL_ROOT if os.path.isdir(os.path.join(_LOCAL_ROOT, "case_2_competitive")) else _DOCKER_ROOT


# ── Tabs (context tab is always visible, data tabs need data) ───────────────
tab_context, tab_prices, tab_promos, tab_avail, tab_compare, tab_raw, tab_screenshots = st.tabs([
    "\U0001f527 Contexto T\u00e9cnico",
    "\U0001f4b0 Evoluci\u00f3n de Precios",
    "\U0001f3af Tendencia de Promociones",
    "\U0001f4e6 Disponibilidad",
    "\U0001f504 Comparaci\u00f3n Temporal",
    "\U0001f5c4\ufe0f Datos Completos",
    "\U0001f4f8 Capturas de Pantalla",
])

# ═══════════════════════════════════════════════════════════════════════════
# TAB 0: Technical Context
# ═══════════════════════════════════════════════════════════════════════════
with tab_context:
    st.markdown(
        '<div class="context-section" style="background-color:{bg};border:1px solid {border};'
        'border-radius:10px;padding:1.8rem;line-height:1.7;">'
        '<h4 style="color:{text};font-weight:700;">\U0001f527 Mejoras T\u00e9cnicas — Dashboard Mejorado</h4>'
        '<p style="color:{sub};font-size:0.93rem;">Este dashboard es una evoluci\u00f3n del Caso 2 original. '
        'Mientras el dashboard base muestra un <strong>snapshot est\u00e1tico</strong> de precios, '
        'esta versi\u00f3n captura <strong>series de tiempo</strong> para analizar tendencias, '
        'variaciones de precio por hora del d\u00eda y cambios en la estrategia competitiva.</p>'
        '</div>'.format(bg=BG_CARD, border=BORDER, text=TEXT, sub=TEXT_SUB),
        unsafe_allow_html=True,
    )

    st.markdown("")

    col_a, col_b = st.columns(2)

    with col_a:
        st.markdown(
            '<div style="background-color:{bg};border:1px solid {border};border-radius:10px;padding:1.5rem;">'
            '<h4 style="color:{orange};font-weight:700;margin:0 0 0.8rem 0;">'
            '\U0001f5c4\ufe0f Nuevo Modelo de Datos (Firestore)</h4>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Problema:</strong> '
            'El modelo original usaba un Document ID fijo (<code>platform_zone_productId_category</code>) '
            'que <strong>sobreescrib\u00eda</strong> cada scrape. No hab\u00eda historial temporal.</p>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Soluci\u00f3n:</strong> '
            'Se cre\u00f3 una colecci\u00f3n paralela <code>competitive_products_ts</code> donde el Document ID '
            'incluye un sufijo de timestamp (<code>YYYYMMDD_HHMM</code>). Cada scrape genera documentos nuevos '
            'en vez de sobreescribir, permitiendo consultar la evoluci\u00f3n hist\u00f3rica.</p>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Colecciones:</strong></p>'
            '<ul style="color:{sub};font-size:0.85rem;">'
            '<li><code>competitive_products</code> \u2014 snapshot actual (dashboard original, sin cambios)</li>'
            '<li><code>competitive_products_ts</code> \u2014 serie de tiempo (este dashboard)</li>'
            '<li><code>competitive_meta_ts</code> \u2014 metadata por batch de scraping</li>'
            '</ul>'
            '</div>'.format(bg=BG_CARD, border=BORDER, text=TEXT, sub=TEXT_SUB, orange=ORANGE),
            unsafe_allow_html=True,
        )

        st.markdown("")

        st.markdown(
            '<div style="background-color:{bg};border:1px solid {border};border-radius:10px;padding:1.5rem;">'
            '<h4 style="color:{orange};font-weight:700;margin:0 0 0.8rem 0;">'
            '\U0001f916 Scrapers con NutJS</h4>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Qu\u00e9 es:</strong> '
            '<a href="https://nutjs.dev" target="_blank">NutJS</a> es una librer\u00eda de automatizaci\u00f3n '
            'de escritorio (mouse + teclado) para Node.js. Se eligi\u00f3 porque las plataformas de delivery '
            '(DiDi, Rappi, Uber Eats) son SPAs con protecci\u00f3n anti-bot que bloquean scrapers tradicionales.</p>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">C\u00f3mo funciona:</strong> '
            'Tres scripts (<code>rappi-set-address.mjs</code>, <code>didi-set-address.mjs</code>, '
            '<code>uber-set-address.mjs</code>) simulan un usuario real: hacen clic en el campo de direcci\u00f3n, '
            'escriben la direcci\u00f3n, seleccionan la sugerencia, buscan "mcdonalds", abren DevTools, '
            'copian el HTML renderizado y lo guardan como archivo.</p>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Direcciones:</strong> '
            'Se definen 20 ubicaciones en un archivo <code>direcciones.json</code> que cubre zonas de '
            'alto poder adquisitivo (Polanco, Roma Norte), clase media (Del Valle, Copilco) y '
            'bajos ingresos (Neza, Iztapalapa) para an\u00e1lisis socioecon\u00f3mico.</p>'
            '</div>'.format(bg=BG_CARD, border=BORDER, text=TEXT, sub=TEXT_SUB, orange=ORANGE),
            unsafe_allow_html=True,
        )

    with col_b:
        st.markdown(
            '<div style="background-color:{bg};border:1px solid {border};border-radius:10px;padding:1.5rem;">'
            '<h4 style="color:{orange};font-weight:700;margin:0 0 0.8rem 0;">'
            '\U0001f310 Infraestructura de Proxy (Squid + Decodo)</h4>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Problema:</strong> '
            'Las plataformas de delivery filtran por geolocalizaci\u00f3n. La VM de GCP (us-central1) '
            'tiene IP de Iowa, USA. Se necesita una IP residencial mexicana para ver el cat\u00e1logo real.</p>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Soluci\u00f3n:</strong> '
            'Se implement\u00f3 una arquitectura de proxy en dos capas:</p>'
            '<ol style="color:{sub};font-size:0.85rem;">'
            '<li><strong>Squid Proxy</strong> (local en la VM, puerto 18080) \u2014 instalado como '
            'servicio <code>systemd</code>, se inicia autom\u00e1ticamente con la VM y se reinicia '
            'solo si se cae. Configurado como proxy transparente sin autenticaci\u00f3n local.</li>'
            '<li><strong>Decodo/Smartproxy</strong> (upstream, mx.decodo.com:20004) \u2014 proveedor de '
            'proxies residenciales mexicanos. Squid reenv\u00eda todo el tr\u00e1fico al upstream '
            'inyectando las credenciales de autenticaci\u00f3n autom\u00e1ticamente v\u00eda '
            '<code>cache_peer</code> con <code>login=user:pass</code>.</li>'
            '</ol>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Beneficios:</strong></p>'
            '<ul style="color:{sub};font-size:0.85rem;">'
            '<li>Chrome no necesita manejar autenticaci\u00f3n de proxy (fuente de errores)</li>'
            '<li>Squid persiste como servicio del OS: <code>sudo systemctl restart squid</code></li>'
            '<li>Credenciales centralizadas en <code>/etc/squid/squid.conf</code></li>'
            '<li>IP de salida: residencial mexicana (Izzi, Telmex) \u2014 no detectable como datacenter</li>'
            '<li>Headers de stealth: <code>forwarded_for delete</code>, <code>via off</code></li>'
            '</ul>'
            '</div>'.format(bg=BG_CARD, border=BORDER, text=TEXT, sub=TEXT_SUB, orange=ORANGE),
            unsafe_allow_html=True,
        )

        st.markdown("")

        st.markdown(
            '<div style="background-color:{bg};border:1px solid {border};border-radius:10px;padding:1.5rem;">'
            '<h4 style="color:{orange};font-weight:700;margin:0 0 0.8rem 0;">'
            '\u23f0 Pipeline Programado (Cron)</h4>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Automatizaci\u00f3n:</strong> '
            'Un shell script (<code>run_pipeline.sh</code>) ejecuta secuencialmente los 3 scrapers NutJS '
            'para cada direcci\u00f3n, luego corre <code>parse_and_upload.py</code> para parsear el HTML '
            'y subir a Firestore.</p>'
            '<p style="color:{sub};font-size:0.88rem;"><strong style="color:{text};">Frecuencia:</strong> '
            '3 veces al d\u00eda, en horarios punta de comida en M\u00e9xico (CST):</p>'
            '<table style="width:100%;font-size:0.85rem;color:{sub};margin:0.5rem 0;">'
            '<tr style="border-bottom:1px solid {border};">'
            '<td style="padding:0.3rem;"><strong style="color:{text};">\U0001f373 Desayuno</strong></td>'
            '<td>8:00 AM CST (14:00 UTC)</td></tr>'
            '<tr style="border-bottom:1px solid {border};">'
            '<td style="padding:0.3rem;"><strong style="color:{text};">\U0001f35d Almuerzo</strong></td>'
            '<td>1:00 PM CST (19:00 UTC)</td></tr>'
            '<tr>'
            '<td style="padding:0.3rem;"><strong style="color:{text};">\U0001f319 Cena</strong></td>'
            '<td>8:00 PM CST (02:00 UTC)</td></tr>'
            '</table>'
            '<p style="color:{sub};font-size:0.88rem;">Esto permite capturar variaciones de precio '
            'por momento del d\u00eda (surge pricing, promociones de almuerzo, etc.).</p>'
            '</div>'.format(bg=BG_CARD, border=BORDER, text=TEXT, sub=TEXT_SUB, orange=ORANGE),
            unsafe_allow_html=True,
        )

    # Architecture diagram
    st.markdown("")
    st.markdown(
        '<div style="background-color:{bg};border:1px solid {border};border-radius:10px;padding:1.5rem;">'
        '<h4 style="color:{text};font-weight:700;margin:0 0 0.8rem 0;">'
        '\U0001f3d7\ufe0f Arquitectura del Pipeline</h4>'
        '<pre style="color:{sub};font-size:0.82rem;line-height:1.6;margin:0;overflow-x:auto;">'
        'Cron (3x/d\u00eda)  \u2500\u2500\u25b6  run_pipeline.sh\n'
        '                       \u2502\n'
        '                       \u251c\u2500\u2500 NutJS Scraper (Rappi)  \u2500\u2500\u25b6 rappi_N.html\n'
        '                       \u251c\u2500\u2500 NutJS Scraper (DiDi)   \u2500\u2500\u25b6 didi_N.html\n'
        '                       \u251c\u2500\u2500 NutJS Scraper (Uber)   \u2500\u2500\u25b6 uber_N.html\n'
        '                       \u2502\n'
        '                       \u2514\u2500\u2500 parse_and_upload.py\n'
        '                              \u2502\n'
        '                              \u251c\u2500\u2500\u25b6 competitive_products     (snapshot)\n'
        '                              \u2514\u2500\u2500\u25b6 competitive_products_ts  (serie temporal)\n'
        '\n'
        'Chrome \u2500\u25b6 Squid (:18080) \u2500\u25b6 Decodo (mx.decodo.com:20004) \u2500\u25b6 Internet (IP mexicana)\n'
        '          systemd service         proxy residencial MX           Izzi/Telmex ISP'
        '</pre>'
        '</div>'.format(bg=BG_CARD, border=BORDER, text=TEXT, sub=TEXT_SUB),
        unsafe_allow_html=True,
    )


# ── Load time-series data from Firestore ────────────────────────────────────
@st.cache_data(ttl=300)
def load_ts_data():
    """Load from competitive_products_ts collection."""
    try:
        from google.cloud import firestore as _fs
        db = _fs.Client(project="rappiai")
        docs = db.collection("competitive_products_ts").stream()
        rows = [doc.to_dict() for doc in docs]
        if rows:
            return pd.DataFrame(rows), "firestore_ts"
    except Exception:
        pass

    # Fallback: try regular collection (single snapshot, limited TS)
    try:
        from google.cloud import firestore as _fs
        db = _fs.Client(project="rappiai")
        docs = db.collection("competitive_products").stream()
        rows = [doc.to_dict() for doc in docs]
        if rows:
            return pd.DataFrame(rows), "firestore_snapshot"
    except Exception:
        pass

    return pd.DataFrame(), "empty"


df, source = load_ts_data()

if df.empty:
    st.stop()

# ── Prepare data ─────────────────────────────────────────────────────────────
# Parse timestamps
for col in ["_uploaded_at", "scrape_timestamp"]:
    if col in df.columns:
        df["timestamp"] = pd.to_datetime(df[col], errors="coerce", utc=True)
        break

if "timestamp" not in df.columns:
    st.error("No se encontr\u00f3 columna de timestamp en los datos.")
    st.stop()

# Drop rows without timestamp
df = df.dropna(subset=["timestamp"])

# Numeric coercions
for col in ["current_price", "original_price", "discount_pct", "rating", "delivery_fee_amount"]:
    if col in df.columns:
        df[col] = pd.to_numeric(df[col], errors="coerce")

# Platform display names
if "platform" in df.columns:
    df["platform_display"] = df["platform"].map(PLATFORM_NAMES).fillna(df["platform"])
else:
    df["platform_display"] = "Desconocido"

# Date column for grouping
df["date"] = df["timestamp"].dt.date
df["hour"] = df["timestamp"].dt.hour
df["scrape_label"] = df["timestamp"].dt.strftime("%Y-%m-%d %H:%M")

# ── Filters ──────────────────────────────────────────────────────────────────
st.markdown(
    '<p style="font-size:0.75rem;color:{};text-transform:uppercase;'
    'letter-spacing:1px;font-weight:600;margin:0 0 0.5rem 0;">'
    'Fuente: {} | {} registros | {} snapshots temporales</p>'.format(
        TEXT_SUB, source.upper(), len(df),
        df["scrape_label"].nunique()),
    unsafe_allow_html=True,
)

col_f1, col_f2, col_f3 = st.columns(3)

with col_f1:
    zones = sorted(df["address_zone"].dropna().unique()) if "address_zone" in df.columns else []
    sel_zones = st.multiselect("Ubicaciones", zones, default=zones[:5] if len(zones) > 5 else zones)
    if sel_zones:
        df = df[df["address_zone"].isin(sel_zones)]

with col_f2:
    platforms = sorted(df["platform_display"].unique())
    sel_platforms = st.multiselect("Plataformas", platforms, default=platforms)
    if sel_platforms:
        df = df[df["platform_display"].isin(sel_platforms)]

with col_f3:
    dates = sorted(df["date"].unique())
    if len(dates) >= 2:
        date_range = st.date_input(
            "Rango de fechas",
            value=(dates[0], dates[-1]),
            min_value=dates[0],
            max_value=dates[-1],
        )
        if isinstance(date_range, tuple) and len(date_range) == 2:
            df = df[(df["date"] >= date_range[0]) & (df["date"] <= date_range[1])]
    else:
        st.caption("Solo {} fecha(s) disponible(s)".format(len(dates)))

if df.empty:
    st.warning("No hay datos con los filtros seleccionados.")
    st.stop()

st.divider()

# Tabs already defined above (tab_context, tab_prices, tab_promos, tab_avail, tab_compare, tab_raw)

# ═══════════════════════════════════════════════════════════════════════════
# TAB 1: Price Evolution
# ═══════════════════════════════════════════════════════════════════════════
with tab_prices:
    st.markdown(
        '<h4 style="color:{};font-weight:700;">'
        '\U0001f4b0 Evoluci\u00f3n del Precio Promedio</h4>'.format(TEXT),
        unsafe_allow_html=True,
    )

    # Average price over time by platform
    price_ts = (
        df.groupby(["scrape_label", "platform_display"])["current_price"]
        .mean()
        .reset_index()
    )
    price_ts["scrape_label"] = pd.to_datetime(price_ts["scrape_label"])

    fig_price = px.line(
        price_ts, x="scrape_label", y="current_price", color="platform_display",
        color_discrete_map=PLATFORM_COLORS,
        labels={"current_price": "Precio Promedio (MX$)", "scrape_label": "Fecha/Hora",
                "platform_display": "Plataforma"},
        markers=True,
    )
    fig_price.update_layout(
        font=dict(family="Inter"), plot_bgcolor="white",
        legend=dict(orientation="h", yanchor="bottom", y=1.02),
        height=450,
    )
    st.plotly_chart(fig_price, use_container_width=True)

    # Price by zone over time
    st.markdown("**Precio promedio por zona a lo largo del tiempo**")
    if "address_zone" in df.columns:
        price_zone = (
            df.groupby(["scrape_label", "address_zone"])["current_price"]
            .mean()
            .reset_index()
        )
        price_zone["scrape_label"] = pd.to_datetime(price_zone["scrape_label"])
        fig_pz = px.line(
            price_zone, x="scrape_label", y="current_price", color="address_zone",
            labels={"current_price": "Precio Promedio (MX$)", "scrape_label": "Fecha/Hora",
                    "address_zone": "Zona"},
            markers=True, height=400,
        )
        fig_pz.update_layout(font=dict(family="Inter"), plot_bgcolor="white",
                             legend=dict(orientation="h", yanchor="bottom", y=1.02))
        st.plotly_chart(fig_pz, use_container_width=True)

    # Price heatmap: hour of day vs platform
    st.markdown("**Precio promedio por hora del d\u00eda (patr\u00f3n diario)**")
    if df["hour"].nunique() > 1:
        heat_data = df.groupby(["hour", "platform_display"])["current_price"].mean().reset_index()
        heat_pivot = heat_data.pivot(index="platform_display", columns="hour", values="current_price")
        fig_heat = px.imshow(
            heat_pivot, text_auto=".0f",
            labels=dict(x="Hora (UTC)", y="Plataforma", color="Precio MX$"),
            color_continuous_scale="RdYlGn_r", aspect="auto",
        )
        fig_heat.update_layout(font=dict(family="Inter"), height=300)
        st.plotly_chart(fig_heat, use_container_width=True)
    else:
        st.info("Se necesitan m\u00faltiples scrapes en diferentes horas para ver el patr\u00f3n diario.")

# ═══════════════════════════════════════════════════════════════════════════
# TAB 2: Promotion Trends
# ═══════════════════════════════════════════════════════════════════════════
with tab_promos:
    st.markdown(
        '<h4 style="color:{};font-weight:700;">'
        '\U0001f3af Tendencia de Promociones y Descuentos</h4>'.format(TEXT),
        unsafe_allow_html=True,
    )

    # % of products with discount over time
    promo_ts = (
        df.groupby(["scrape_label", "platform_display"])
        .apply(lambda g: pd.Series({
            "pct_discount": (g["discount_pct"].notna() & (g["discount_pct"] > 0)).mean() * 100,
            "avg_discount": g.loc[g["discount_pct"] > 0, "discount_pct"].mean() if (g["discount_pct"] > 0).any() else 0,
            "count": len(g),
        }))
        .reset_index()
    )
    promo_ts["scrape_label"] = pd.to_datetime(promo_ts["scrape_label"])

    col_p1, col_p2 = st.columns(2)
    with col_p1:
        fig_disc_pct = px.line(
            promo_ts, x="scrape_label", y="pct_discount", color="platform_display",
            color_discrete_map=PLATFORM_COLORS,
            labels={"pct_discount": "% Productos con Descuento", "scrape_label": "Fecha/Hora",
                    "platform_display": "Plataforma"},
            title="% de Productos con Descuento",
            markers=True,
        )
        fig_disc_pct.update_layout(font=dict(family="Inter"), plot_bgcolor="white", height=400)
        st.plotly_chart(fig_disc_pct, use_container_width=True)

    with col_p2:
        fig_disc_avg = px.line(
            promo_ts, x="scrape_label", y="avg_discount", color="platform_display",
            color_discrete_map=PLATFORM_COLORS,
            labels={"avg_discount": "Descuento Promedio (%)", "scrape_label": "Fecha/Hora",
                    "platform_display": "Plataforma"},
            title="Descuento Promedio (entre los que tienen)",
            markers=True,
        )
        fig_disc_avg.update_layout(font=dict(family="Inter"), plot_bgcolor="white", height=400)
        st.plotly_chart(fig_disc_avg, use_container_width=True)

    # Top products that changed discount the most
    st.markdown("**Productos con mayor variaci\u00f3n de precio**")
    if "name" in df.columns and df["scrape_label"].nunique() > 1:
        price_var = (
            df.groupby(["name", "platform_display"])["current_price"]
            .agg(["min", "max", "mean", "std", "count"])
            .reset_index()
        )
        price_var["range"] = price_var["max"] - price_var["min"]
        price_var = price_var[price_var["count"] > 1].nlargest(15, "range")
        if not price_var.empty:
            price_var_display = price_var.rename(columns={
                "platform_display": "Plataforma", "name": "Producto",
                "min": "M\u00ednimo", "max": "M\u00e1ximo", "mean": "Promedio",
                "std": "Desv. Est.", "range": "Rango", "count": "Observaciones",
            })
            st.dataframe(
                price_var_display.style.format({
                    "M\u00ednimo": "MX${:.0f}", "M\u00e1ximo": "MX${:.0f}",
                    "Promedio": "MX${:.0f}", "Desv. Est.": "{:.1f}",
                    "Rango": "MX${:.0f}",
                }, na_rep="\u2014"),
                use_container_width=True, hide_index=True,
            )
        else:
            st.info("Se necesitan m\u00e1s snapshots para detectar variaciones de precio.")
    else:
        st.info("Se necesitan al menos 2 snapshots para calcular variaciones.")

# ═══════════════════════════════════════════════════════════════════════════
# TAB 3: Availability
# ═══════════════════════════════════════════════════════════════════════════
with tab_avail:
    st.markdown(
        '<h4 style="color:{};font-weight:700;">'
        '\U0001f4e6 Disponibilidad y Portafolio en el Tiempo</h4>'.format(TEXT),
        unsafe_allow_html=True,
    )

    # Number of products per scrape per platform
    avail_ts = (
        df.groupby(["scrape_label", "platform_display"])
        .size()
        .reset_index(name="num_products")
    )
    avail_ts["scrape_label"] = pd.to_datetime(avail_ts["scrape_label"])

    fig_avail = px.bar(
        avail_ts, x="scrape_label", y="num_products", color="platform_display",
        barmode="group",
        color_discrete_map=PLATFORM_COLORS,
        labels={"num_products": "Productos Disponibles", "scrape_label": "Fecha/Hora",
                "platform_display": "Plataforma"},
        title="Productos Disponibles por Scrape",
    )
    fig_avail.update_layout(font=dict(family="Inter"), plot_bgcolor="white", height=400,
                            legend=dict(orientation="h", yanchor="bottom", y=1.02))
    st.plotly_chart(fig_avail, use_container_width=True)

    # Categories over time
    if "category" in df.columns:
        st.markdown("**Categor\u00edas disponibles por plataforma a lo largo del tiempo**")
        cat_ts = (
            df.groupby(["scrape_label", "platform_display"])["category"]
            .nunique()
            .reset_index(name="num_categories")
        )
        cat_ts["scrape_label"] = pd.to_datetime(cat_ts["scrape_label"])
        fig_cat = px.line(
            cat_ts, x="scrape_label", y="num_categories", color="platform_display",
            color_discrete_map=PLATFORM_COLORS,
            labels={"num_categories": "Categor\u00edas", "scrape_label": "Fecha/Hora",
                    "platform_display": "Plataforma"},
            markers=True, height=350,
        )
        fig_cat.update_layout(font=dict(family="Inter"), plot_bgcolor="white")
        st.plotly_chart(fig_cat, use_container_width=True)

    # Delivery fee over time
    if "delivery_fee_amount" in df.columns:
        st.markdown("**Tarifa de env\u00edo promedio en el tiempo**")
        fee_ts = (
            df.groupby(["scrape_label", "platform_display"])["delivery_fee_amount"]
            .mean()
            .reset_index()
        )
        fee_ts["scrape_label"] = pd.to_datetime(fee_ts["scrape_label"])
        fig_fee = px.line(
            fee_ts, x="scrape_label", y="delivery_fee_amount", color="platform_display",
            color_discrete_map=PLATFORM_COLORS,
            labels={"delivery_fee_amount": "Tarifa Env\u00edo (MX$)", "scrape_label": "Fecha/Hora",
                    "platform_display": "Plataforma"},
            markers=True, height=350,
        )
        fig_fee.update_layout(font=dict(family="Inter"), plot_bgcolor="white")
        st.plotly_chart(fig_fee, use_container_width=True)

# ═══════════════════════════════════════════════════════════════════════════
# TAB 4: Temporal Comparison
# ═══════════════════════════════════════════════════════════════════════════
with tab_compare:
    st.markdown(
        '<h4 style="color:{};font-weight:700;">'
        '\U0001f504 Comparaci\u00f3n entre Snapshots</h4>'.format(TEXT),
        unsafe_allow_html=True,
    )

    scrape_times = sorted(df["scrape_label"].unique())
    if len(scrape_times) < 2:
        st.info("Se necesitan al menos 2 snapshots para comparar. Los datos se acumulan con cada corrida del pipeline.")
        st.stop()

    col_s1, col_s2 = st.columns(2)
    with col_s1:
        snap_a = st.selectbox("Snapshot A (anterior)", scrape_times, index=0)
    with col_s2:
        snap_b = st.selectbox("Snapshot B (posterior)", scrape_times, index=len(scrape_times) - 1)

    df_a = df[df["scrape_label"] == snap_a]
    df_b = df[df["scrape_label"] == snap_b]

    # Summary comparison
    k1, k2, k3, k4 = st.columns(4)
    with k1:
        delta_products = len(df_b) - len(df_a)
        st.metric("Productos", len(df_b), delta=delta_products)
    with k2:
        avg_a = df_a["current_price"].mean()
        avg_b = df_b["current_price"].mean()
        st.metric("Precio Promedio", "MX${:.0f}".format(avg_b),
                  delta="MX${:+.0f}".format(avg_b - avg_a))
    with k3:
        disc_a = (df_a["discount_pct"].notna() & (df_a["discount_pct"] > 0)).mean() * 100
        disc_b = (df_b["discount_pct"].notna() & (df_b["discount_pct"] > 0)).mean() * 100
        st.metric("% con Descuento", "{:.0f}%".format(disc_b),
                  delta="{:+.0f}pp".format(disc_b - disc_a))
    with k4:
        cats_a = df_a["category"].nunique() if "category" in df_a.columns else 0
        cats_b = df_b["category"].nunique() if "category" in df_b.columns else 0
        st.metric("Categor\u00edas", cats_b, delta=cats_b - cats_a)

    st.divider()

    # Price changes per product
    if "name" in df.columns and "platform" in df.columns:
        st.markdown("**Cambios de precio por producto**")
        merge_cols = ["name", "platform_display"]
        prices_a = df_a.groupby(merge_cols)["current_price"].mean().reset_index().rename(
            columns={"current_price": "precio_A"})
        prices_b = df_b.groupby(merge_cols)["current_price"].mean().reset_index().rename(
            columns={"current_price": "precio_B"})
        merged = prices_a.merge(prices_b, on=merge_cols, how="outer")
        merged["cambio"] = merged["precio_B"] - merged["precio_A"]
        merged["cambio_pct"] = (merged["cambio"] / merged["precio_A"] * 100).round(1)
        merged = merged.dropna(subset=["cambio"]).sort_values("cambio")

        if not merged.empty:
            col_up, col_down = st.columns(2)
            with col_down:
                st.markdown("\U0001f7e2 **Bajaron de precio**")
                downs = merged[merged["cambio"] < 0].head(10)
                if not downs.empty:
                    st.dataframe(
                        downs.rename(columns={
                            "platform_display": "Plataforma", "name": "Producto",
                            "precio_A": "Precio A", "precio_B": "Precio B",
                            "cambio": "Cambio MX$", "cambio_pct": "Cambio %",
                        }).style.format({
                            "Precio A": "MX${:.0f}", "Precio B": "MX${:.0f}",
                            "Cambio MX$": "MX${:+.0f}", "Cambio %": "{:+.1f}%",
                        }, na_rep="\u2014"),
                        use_container_width=True, hide_index=True,
                    )
                else:
                    st.caption("Ning\u00fan producto baj\u00f3 de precio.")

            with col_up:
                st.markdown("\U0001f534 **Subieron de precio**")
                ups = merged[merged["cambio"] > 0].sort_values("cambio", ascending=False).head(10)
                if not ups.empty:
                    st.dataframe(
                        ups.rename(columns={
                            "platform_display": "Plataforma", "name": "Producto",
                            "precio_A": "Precio A", "precio_B": "Precio B",
                            "cambio": "Cambio MX$", "cambio_pct": "Cambio %",
                        }).style.format({
                            "Precio A": "MX${:.0f}", "Precio B": "MX${:.0f}",
                            "Cambio MX$": "MX${:+.0f}", "Cambio %": "{:+.1f}%",
                        }, na_rep="\u2014"),
                        use_container_width=True, hide_index=True,
                    )
                else:
                    st.caption("Ning\u00fan producto subi\u00f3 de precio.")

# ═══════════════════════════════════════════════════════════════════════════
# TAB 5: Raw Data Explorer
# ═══════════════════════════════════════════════════════════════════════════
with tab_raw:
    st.markdown(
        '<h4 style="color:{};font-weight:700;">'
        '\U0001f5c4\ufe0f Explorador de Datos Completo</h4>'.format(TEXT),
        unsafe_allow_html=True,
    )

    st.caption("{} registros | {} snapshots | {} zonas | {} plataformas".format(
        len(df), df["scrape_label"].nunique(),
        df["address_zone"].nunique() if "address_zone" in df.columns else "?",
        df["platform_display"].nunique(),
    ))

    # Column selector
    all_cols = df.columns.tolist()
    default_cols = [c for c in [
        "scrape_label", "platform_display", "address_zone", "name", "category",
        "current_price", "original_price", "discount_pct", "rating",
        "delivery_fee_amount", "available_now",
    ] if c in all_cols]

    sel_cols = st.multiselect("Columnas", all_cols, default=default_cols)
    if sel_cols:
        st.dataframe(df[sel_cols].sort_values("scrape_label", ascending=False),
                      use_container_width=True, height=500, hide_index=True)

    # Download
    dl1, dl2, _ = st.columns([1, 1, 4])
    with dl1:
        st.download_button(
            "\U0001f4e5 Descargar CSV (Serie Temporal)",
            data=df.to_csv(index=False).encode("utf-8"),
            file_name="competitive_timeseries.csv",
            mime="text/csv",
        )
    with dl2:
        st.download_button(
            "\U0001f4e5 Descargar JSON",
            data=df.to_json(orient="records", force_ascii=False, indent=2).encode("utf-8"),
            file_name="competitive_timeseries.json",
            mime="application/json",
        )

# ═══════════════════════════════════════════════════════════════════════════
# TAB 7: Screenshots
# ═══════════════════════════════════════════════════════════════════════════
with tab_screenshots:
    st.markdown(
        '<h4 style="color:{};font-weight:700;">📸 Capturas de Pantalla del Pipeline</h4>'.format(TEXT),
        unsafe_allow_html=True,
    )
    st.markdown(
        '<p style="color:{};">Capturas tomadas automáticamente al final de cada scraper NutJS. '
        'Se guardan en <code>~/screenshots/</code> en la VM y se montan en Docker '
        'como <code>/app/screenshots</code> (solo lectura).</p>'.format(TEXT_SUB),
        unsafe_allow_html=True,
    )

    _SCREENSHOTS_DOCKER = Path("/app/screenshots")
    _SCREENSHOTS_LOCAL  = Path.home() / "screenshots"
    _SCREENSHOTS_DIR    = _SCREENSHOTS_DOCKER if _SCREENSHOTS_DOCKER.is_dir() else _SCREENSHOTS_LOCAL

    if not _SCREENSHOTS_DIR.is_dir():
        st.warning(
            "No se encontró el directorio de capturas en `{}` ni en `{}`. "
            "Ejecuta el pipeline para generar las primeras capturas.".format(
                _SCREENSHOTS_DOCKER, _SCREENSHOTS_LOCAL)
        )
    else:
        all_imgs = list(_SCREENSHOTS_DIR.glob("*.jpg")) + list(_SCREENSHOTS_DIR.glob("*.png"))
        if not all_imgs:
            st.info("El directorio `{}` existe pero no contiene capturas todavía.".format(_SCREENSHOTS_DIR))
        else:
            # Parse filenames: rappi_screen_3.jpg / didi_screen_3.jpg / uber_screen_3.jpg
            parsed = []
            for p in all_imgs:
                parts = p.stem.split("_screen_")  # ["rappi", "3"]
                if len(parts) == 2:
                    plat, addr = parts[0], parts[1]
                    mtime = p.stat().st_mtime
                    parsed.append({"path": p, "platform": plat, "addr": addr, "mtime": mtime})

            if not parsed:
                st.warning("No se encontraron capturas con el formato esperado (rappi_screen_N.jpg, etc.).")
            else:
                import pandas as _pd
                # Sort newest first
                meta_df = _pd.DataFrame(parsed).sort_values("mtime", ascending=False).reset_index(drop=True)

                col_filter1, col_filter2 = st.columns(2)
                with col_filter1:
                    addrs = sorted(meta_df["addr"].unique(), key=lambda x: int(x) if x.isdigit() else 999)
                    sel_addr = st.selectbox("Dirección #", ["Todas"] + addrs)
                with col_filter2:
                    plats = sorted(meta_df["platform"].unique())
                    sel_plat = st.selectbox("Plataforma", ["Todas"] + plats)

                filtered = meta_df.copy()
                if sel_addr != "Todas":
                    filtered = filtered[filtered["addr"] == sel_addr]
                if sel_plat != "Todas":
                    filtered = filtered[filtered["platform"] == sel_plat]

                if filtered.empty:
                    st.info("No hay capturas para los filtros seleccionados.")
                else:
                    cols = st.columns(min(3, len(filtered)))
                    for i, (_, row) in enumerate(filtered.iterrows()):
                        with cols[i % 3]:
                            mtime = datetime.fromtimestamp(row["mtime"])
                            st.image(str(row["path"]), width=400,
                                     caption="{} · Dir #{} · {}".format(
                                         row["platform"].capitalize(), row["addr"],
                                         mtime.strftime("%d/%m %H:%M")))

                st.markdown("---")
                st.caption("Total: {} capturas en `{}`".format(len(all_imgs), _SCREENSHOTS_DIR))
