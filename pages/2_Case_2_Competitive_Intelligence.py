import os
import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import json
from pathlib import Path

# ── Page config ──────────────────────────────────────────────────────────────
st.set_page_config(
    page_title="Caso 2 — Inteligencia Competitiva",
    page_icon="🔍",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ── Emoji constants ──────────────────────────────────────────────────────────
E_SEARCH = "\U0001f50d"
E_TARGET = "\U0001f3af"
E_BULB = "\U0001f4a1"
E_GEAR = "\u2699\ufe0f"
E_MONEY = "\U0001f4b0"
E_CHART = "\U0001f4ca"
E_BOX = "\U0001f4e6"
E_STAR = "\u2b50"
E_DOWN = "\U0001f4e5"
E_ROCKET = "\U0001f680"
E_SHIELD = "\U0001f6e1\ufe0f"
E_DB = "\U0001f5c4\ufe0f"
E_GLOBE = "\U0001f310"
E_CHECK = "\u2705"
E_DESKTOP = "\U0001f5a5\ufe0f"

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
/* ── Page header ────────────────────────────────────────────────────── */
.page-header {{
    background-color: {bg_card};
    border: 1px solid {border};
    border-radius: 12px;
    padding: 2rem 2rem;
    margin-bottom: 2rem;
    border-left: 4px solid {orange};
}}
.page-header h1 {{
    color: {text};
    font-size: 1.6rem;
    font-weight: 800;
    margin: 0 0 0.3rem 0;
}}
.page-header .accent {{
    color: {orange};
}}
.page-header p {{
    color: {text_sub};
    font-size: 0.93rem;
    margin: 0;
}}

/* ── Content sections ───────────────────────────────────────────────── */
.context-section {{
    background-color: {bg_card};
    border: 1px solid {border};
    border-radius: 10px;
    padding: 1.8rem;
    line-height: 1.7;
}}
.context-section h4 {{
    color: {text};
    font-weight: 700;
    font-size: 1.05rem;
    margin: 0 0 0.6rem 0;
}}
.context-section p {{
    color: {text_sub};
    font-size: 0.93rem;
}}
.context-section li {{
    color: {text_sub};
    font-size: 0.93rem;
    margin-bottom: 0.3rem;
}}
.context-section strong {{
    color: {text};
}}

/* ── Tabs ────────────────────────────────────────────────────────────── */
.stTabs [data-baseweb="tab-list"] {{
    gap: 4px;
    border-bottom: 2px solid {border};
}}
.stTabs [data-baseweb="tab"] {{
    font-weight: 600;
    font-size: 0.9rem;
    color: {text_sub};
    border-radius: 0;
    padding: 0.6rem 1rem;
    border-bottom: 2px solid transparent;
    margin-bottom: -2px;
}}
.stTabs [aria-selected="true"] {{
    color: {orange} !important;
    border-bottom-color: {orange} !important;
}}
</style>
""".format(
    orange=ORANGE, bg_card=BG_CARD, text=TEXT,
    text_sub=TEXT_SUB, border=BORDER,
)

st.markdown(_CSS, unsafe_allow_html=True)

# ── Resolve project root (same logic as Case 1) ─────────────────────────────
_PAGES_DIR = os.path.dirname(__file__)
_LOCAL_ROOT = os.path.abspath(os.path.join(_PAGES_DIR, "..", ".."))
_DOCKER_ROOT = os.path.abspath(os.path.join(_PAGES_DIR, ".."))
_PROJECT_ROOT = _LOCAL_ROOT if os.path.isdir(os.path.join(_LOCAL_ROOT, "case_2_competitive")) else _DOCKER_ROOT


# ── Top bar (branding + candidate) ───────────────────────────────────────────

st.markdown(
    '<div class="top-bar">'
    '<div style="display:flex;align-items:center;gap:1.2rem;">'
    '<span class="brand">RAPPI AI</span>'
    '<nav class="nav">'
    '<a href="/" target="_self">Inicio</a>'
    '<a href="/Case_1_Intelligent_Analysis" target="_self">Caso 1</a>'
    '<a href="/Case_2_Competitive_Intelligence" target="_self" class="active">Caso 2</a>'
    '<a href="/Case_2_Time_Series_Dashboard" target="_self">Caso 2 Mejorado</a>'
    '</nav></div>'
    '<div class="candidate">Candidato: <strong>José Zarabanda</strong></div>'
    '</div>', unsafe_allow_html=True,
)

# ── Page header ──────────────────────────────────────────────────────────────
st.markdown(
    '<div class="page-header">'
    '<h1>' + E_SEARCH + ' Caso 2 — <span class="accent">Inteligencia Competitiva</span></h1>'
    '<p>Web scraping, extracción de datos y análisis estratégico competitivo</p>'
    '</div>',
    unsafe_allow_html=True,
)


# ── Tabs ─────────────────────────────────────────────────────────────────────
tab_context, tab_dashboard, tab_findings, tab_screenshots = st.tabs(
    ["Contexto del Problema", "Dashboard Interactivo", "Hallazgos Clave", "\U0001f4f8 Capturas de Pantalla"]
)

# ── Tab 1: Problem Context ───────────────────────────────────────────────────
with tab_context:
    _ctx2 = (
        '<div class="context-section">'
        '<h4>' + E_TARGET + ' El Desafío del Scraping</h4>'
        '<p>En el paisaje hipercompetitivo de delivery de comida y supermercado, '
        'mantenerse adelante requiere visibilidad en tiempo real de las '
        'estrategias de los competidores. Rappi necesita un sistema automatizado '
        'para monitorear y analizar datos públicamente disponibles de plataformas '
        'rivales — incluyendo precios, promociones, cobertura de entrega y '
        'tendencias de adquisición de comercios.</p>'
        '<h4>' + E_BULB + ' Solución Implementada</h4>'
        '<p>Se diseñó e implementó un <strong>pipeline completo de web-scraping</strong> que:</p>'
        '<ul>'
        '<li>' + E_DESKTOP + ' <strong>VM en GCP</strong> (e2-medium, us-central1) con Chrome Desktop '
        'Remoto y proxy residencial mexicano (Decodo) para navegación geo-localizada.</li>'
        '<li>' + E_GLOBE + ' <strong>OpenClaw</strong> para iniciar sesiones autenticadas en '
        'DiDi Food, Rappi y Uber Eats desde Chrome con proxy MX.</li>'
        '<li>' + E_GEAR + ' <strong>3 parsers en Python</strong> (BeautifulSoup) que extraen '
        'datos estructurados del HTML guardado de cada plataforma: '
        '<code>parse_didi.py</code> (116 productos), '
        '<code>parse_rappi.py</code> (45 productos), '
        '<code>parse_ubereats.py</code> (52 productos).</li>'
        '<li>' + E_DB + ' <strong>Firestore</strong> como base de datos para almacenamiento '
        'persistente de los 213 productos scrapeados, consumidos en tiempo real por el dashboard.</li>'
        '<li>' + E_CHART + ' <strong>Dashboard interactivo en Streamlit</strong> con gráficos '
        'filtrables, tablas comparativas y descarga de datos maestros.</li>'
        '</ul>'
        '<h4>' + E_GEAR + ' Stack Técnico</h4>'
        '<p><strong>Infraestructura:</strong> GCP VM + Chrome Remote Desktop + Proxy Residencial MX (Decodo)</p>'
        '<p><strong>Scraping:</strong> OpenClaw (sesiones) + Chrome + BeautifulSoup (parseo HTML)</p>'
        '<p><strong>Almacenamiento:</strong> Google Cloud Firestore (proyecto rappiai, modo nativo)</p>'
        '<p><strong>Visualización:</strong> Streamlit + Plotly + Pandas (desplegado en Docker)</p>'
        '<p><strong>Ubicaciones scrapeadas:</strong></p>'
        '<ul>'
        '<li><strong>Polanco</strong> — Av. Presidente Masaryk 61, CDMX (zona de alto poder adquisitivo)</li>'
        '<li><strong>Tlacoquemécatl</strong> — Felix Cuevas 369, CDMX (zona de clase media)</li>'
        '</ul>'
        '</div>'
    )
    st.markdown(_ctx2, unsafe_allow_html=True)

    # ── Download button for original document ────────────────────────────
    st.markdown(
        f"<p style='font-size:0.78rem;color:{TEXT_SUB};margin:1.2rem 0 0.5rem;"
        "text-transform:uppercase;letter-spacing:1px;font-weight:600;'>"
        "⬇ DOCUMENTO ORIGINAL</p>",
        unsafe_allow_html=True,
    )
    dl1, _ = st.columns([1, 3])
    _docx_path = os.path.join(_PROJECT_ROOT, "docs", "caso_tecnico_2.docx")
    with dl1:
        if os.path.isfile(_docx_path):
            with open(_docx_path, "rb") as f:
                st.download_button(
                    "📄 Caso Técnico 2 (.docx)",
                    data=f,
                    file_name="Caso Técnico 2 - Competitive Intelligence Rappi.docx",
                    mime="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    use_container_width=True,
                )

# ── Tab 2: Interactive Dashboard ─────────────────────────────────────────────
with tab_dashboard:
    # ── Load data from Firestore ─────────────────────────────────────────
    @st.cache_data(ttl=300)
    def load_competitive_data():
        """Load competitive data from Firestore or fall back to local CSV."""
        try:
            from google.cloud import firestore as _fs
            # Try SA key from env, then from file
            db = _fs.Client(project="rappiai")
            docs = db.collection("competitive_products").stream()
            rows = [doc.to_dict() for doc in docs]
            if rows:
                return pd.DataFrame(rows), "firestore"
        except Exception:
            pass

        # Fallback: load from local CSV files
        data_dir = Path(_PROJECT_ROOT) / "case_2_competitive" / "data_raw"
        frames = []
        for csv_name in ["didi_mcdonalds_polanco.csv", "rappi_test.csv", "uber_test.csv"]:
            csv_path = data_dir / csv_name
            if csv_path.exists():
                frames.append(pd.read_csv(csv_path))
        if frames:
            return pd.concat(frames, ignore_index=True), "csv"
        return pd.DataFrame(), "empty"

    df, source = load_competitive_data()

    if df.empty:
        st.warning("No hay datos competitivos disponibles. Ejecuta los scrapers primero.")
        st.stop()

    # ── Location selector ─────────────────────────────────────────────────
    ZONE_LABELS = {
        "Polanco": "\U0001f4cd Polanco — Masaryk 61 (Alto poder adquisitivo)",
        "Tlacoquemecatl": "\U0001f4cd Tlacoquemécatl — Felix Cuevas 369 (Clase media)",
        "Neza": "\U0001f4cd Neza — Av. Texcoco 122 (Bajos ingresos)",
        "RomaNorte": "\U0001f4cd Roma Norte — Álvaro Obregón 110 (Alto poder adquisitivo)",
    }
    available_zones = sorted(df["address_zone"].dropna().unique()) if "address_zone" in df.columns else []
    if len(available_zones) > 1:
        zone_options = ["Todas las ubicaciones"] + available_zones
        zone_labels_list = ["\U0001f30e Todas las ubicaciones"] + [
            ZONE_LABELS.get(z, z) for z in available_zones
        ]
        sel_zone = st.selectbox(
            "Ubicación",
            options=zone_options,
            format_func=lambda x: ZONE_LABELS.get(x, x) if x != "Todas las ubicaciones" else "\U0001f30e Todas las ubicaciones",
        )
        if sel_zone != "Todas las ubicaciones":
            df = df[df["address_zone"] == sel_zone].copy()
            st.caption("Mostrando datos de: **{}**".format(ZONE_LABELS.get(sel_zone, sel_zone)))
        else:
            st.caption("Mostrando datos de **{} ubicaciones**: {}".format(
                len(available_zones), ", ".join(available_zones)))
    elif len(available_zones) == 1:
        st.caption("Ubicación: **{}**".format(ZONE_LABELS.get(available_zones[0], available_zones[0])))

    # Normalize column names
    if "current_price" in df.columns:
        df["current_price"] = pd.to_numeric(df["current_price"], errors="coerce")
    if "original_price" in df.columns:
        df["original_price"] = pd.to_numeric(df["original_price"], errors="coerce")
    if "discount_pct" in df.columns:
        df["discount_pct"] = pd.to_numeric(df["discount_pct"], errors="coerce")
    if "rating" in df.columns:
        df["rating"] = pd.to_numeric(df["rating"], errors="coerce")

    # Platform display names
    PLATFORM_NAMES = {"didi_food": "DiDi Food", "rappi": "Rappi", "uber_eats": "Uber Eats"}
    PLATFORM_COLORS = {"DiDi Food": "#FF6633", "Rappi": "#FF441F", "Uber Eats": "#06C167"}
    if "platform" in df.columns:
        df["platform_display"] = df["platform"].map(PLATFORM_NAMES).fillna(df["platform"])
    else:
        df["platform_display"] = "Desconocido"

    # ── Download buttons ──────────────────────────────────────────────────
    dl1, dl2, dl_spacer = st.columns([1, 1, 4])
    with dl1:
        csv_data = df.to_csv(index=False).encode("utf-8")
        st.download_button(
            label=E_DOWN + " Descargar CSV",
            data=csv_data,
            file_name="competitive_data_master.csv",
            mime="text/csv",
        )
    with dl2:
        json_data = df.to_json(orient="records", force_ascii=False, indent=2).encode("utf-8")
        st.download_button(
            label=E_DOWN + " Descargar JSON",
            data=json_data,
            file_name="competitive_data_master.json",
            mime="application/json",
        )

    # ── KPI Metrics ──────────────────────────────────────────────────────
    st.markdown(
        '<p style="font-size:0.75rem;color:{};text-transform:uppercase;'
        'letter-spacing:1px;font-weight:600;margin:0 0 0.5rem 0;">'
        'Fuente: {} | {} productos | {} plataformas</p>'.format(
            TEXT_SUB, source.upper(), len(df),
            df["platform_display"].nunique()),
        unsafe_allow_html=True,
    )

    k1, k2, k3, k4 = st.columns(4)
    with k1:
        avg_price = df["current_price"].mean()
        st.metric("Precio Promedio", "MX${:.0f}".format(avg_price))
    with k2:
        has_disc = df["discount_pct"].notna() & (df["discount_pct"] > 0)
        disc_pct = has_disc.sum() / len(df) * 100 if len(df) else 0
        st.metric("Productos con Descuento", "{:.0f}%".format(disc_pct))
    with k3:
        n_cats = df["category"].nunique() if "category" in df.columns else 0
        st.metric("Categorías", str(n_cats))
    with k4:
        platforms = df["platform_display"].unique().tolist()
        st.metric("Plataformas", ", ".join(sorted(platforms)))

    st.divider()

    # ── 1. Price Comparison Matrix ───────────────────────────────────────
    st.markdown(
        '<h4 style="color:{};font-weight:700;">{} Matriz de Comparación de Precios</h4>'.format(
            TEXT, E_MONEY),
        unsafe_allow_html=True,
    )

    # Find products shared across platforms (by name similarity)
    if "name" in df.columns and "platform_display" in df.columns:
        # Pivot: products × platforms with avg price
        price_pivot = df.groupby(["name", "platform_display"])["current_price"].mean().reset_index()
        price_wide = price_pivot.pivot(index="name", columns="platform_display", values="current_price")
        # Keep only products that appear in 2+ platforms
        shared_mask = price_wide.notna().sum(axis=1) >= 2
        shared_products = price_wide[shared_mask].sort_index()

        if not shared_products.empty:
            col_a, col_b = st.columns([2, 1])
            with col_a:
                st.markdown("**Productos compartidos entre plataformas** ({} productos)".format(
                    len(shared_products)))
                st.dataframe(
                    shared_products.style.format("MX${:.0f}", na_rep="—").background_gradient(
                        cmap="RdYlGn_r", axis=1),
                    use_container_width=True,
                    height=min(400, 35 * len(shared_products) + 40),
                )
            with col_b:
                # Price difference summary
                if len(price_wide.columns) >= 2:
                    cols = sorted(price_wide.columns.tolist())
                    for i in range(len(cols)):
                        for j in range(i+1, len(cols)):
                            both = price_wide[[cols[i], cols[j]]].dropna()
                            if not both.empty:
                                diff = (both[cols[i]] - both[cols[j]]).mean()
                                cheaper = cols[i] if diff < 0 else cols[j]
                                st.info(
                                    "**{} vs {}**: {} es ~MX${:.0f} más barato en promedio "
                                    "({} productos comparables)".format(
                                        cols[i], cols[j], cheaper, abs(diff), len(both)))
        else:
            st.info("No se encontraron productos con nombre idéntico en múltiples plataformas.")

        # Per-platform average by category
        st.markdown("**Precio promedio por categoría y plataforma**")
        cat_avg = df.groupby(["category", "platform_display"])["current_price"].mean().reset_index()
        fig_cat = px.bar(
            cat_avg, x="category", y="current_price", color="platform_display",
            barmode="group",
            color_discrete_map=PLATFORM_COLORS,
            labels={"current_price": "Precio (MX$)", "category": "Categoría",
                    "platform_display": "Plataforma"},
            height=450,
        )
        fig_cat.update_layout(
            xaxis_tickangle=-45,
            font=dict(family="Inter"),
            plot_bgcolor="white",
            legend=dict(orientation="h", yanchor="bottom", y=1.02),
        )
        st.plotly_chart(fig_cat, use_container_width=True)

    st.divider()

    # ── 2. Promotion Tracker ─────────────────────────────────────────────
    st.markdown(
        '<h4 style="color:{};font-weight:700;">{} Rastreador de Promociones</h4>'.format(
            TEXT, E_TARGET),
        unsafe_allow_html=True,
    )

    disc_df = df[df["discount_pct"].notna() & (df["discount_pct"] > 0)].copy()
    if not disc_df.empty:
        col_p1, col_p2 = st.columns(2)
        with col_p1:
            # Discount distribution by platform
            fig_disc = px.histogram(
                disc_df, x="discount_pct", color="platform_display",
                nbins=20, barmode="overlay", opacity=0.7,
                color_discrete_map=PLATFORM_COLORS,
                labels={"discount_pct": "Descuento (%)", "platform_display": "Plataforma"},
                title="Distribución de Descuentos",
            )
            fig_disc.update_layout(font=dict(family="Inter"), plot_bgcolor="white")
            st.plotly_chart(fig_disc, use_container_width=True)

        with col_p2:
            # Top discounts table
            top_disc = disc_df.nlargest(10, "discount_pct")[
                ["platform_display", "name", "current_price", "original_price", "discount_pct"]
            ].rename(columns={
                "platform_display": "Plataforma", "name": "Producto",
                "current_price": "Precio Actual", "original_price": "Precio Original",
                "discount_pct": "Descuento %"
            })
            st.markdown("**Top 10 Descuentos**")
            st.dataframe(top_disc, use_container_width=True, hide_index=True)

        # Discount by category
        disc_by_cat = disc_df.groupby(["category", "platform_display"])["discount_pct"].mean().reset_index()
        fig_dcat = px.bar(
            disc_by_cat, x="category", y="discount_pct", color="platform_display",
            barmode="group",
            color_discrete_map=PLATFORM_COLORS,
            labels={"discount_pct": "Descuento Promedio (%)", "category": "Categoría",
                    "platform_display": "Plataforma"},
            title="Descuento Promedio por Categoría",
            height=400,
        )
        fig_dcat.update_layout(xaxis_tickangle=-45, font=dict(family="Inter"), plot_bgcolor="white")
        st.plotly_chart(fig_dcat, use_container_width=True)
    else:
        st.info("No se encontraron productos con descuento en los datos actuales.")

    st.divider()

    # ── 3. Portfolio Analysis ────────────────────────────────────────────
    st.markdown(
        '<h4 style="color:{};font-weight:700;">{} Análisis de Portafolio</h4>'.format(
            TEXT, E_CHART),
        unsafe_allow_html=True,
    )

    col_r1, col_r2 = st.columns(2)
    with col_r1:
        # Products per platform
        plat_counts = df.groupby("platform_display")["name"].count().reset_index()
        plat_counts.columns = ["Plataforma", "Productos"]
        fig_pie = px.pie(
            plat_counts, values="Productos", names="Plataforma",
            color="Plataforma", color_discrete_map=PLATFORM_COLORS,
            title="Productos por Plataforma",
            hole=0.4,
        )
        fig_pie.update_layout(font=dict(family="Inter"))
        st.plotly_chart(fig_pie, use_container_width=True)

    with col_r2:
        # Price range by platform (box plot)
        fig_box = px.box(
            df, x="platform_display", y="current_price",
            color="platform_display",
            color_discrete_map=PLATFORM_COLORS,
            labels={"current_price": "Precio (MX$)", "platform_display": "Plataforma"},
            title="Rango de Precios por Plataforma",
        )
        fig_box.update_layout(font=dict(family="Inter"), plot_bgcolor="white", showlegend=False)
        st.plotly_chart(fig_box, use_container_width=True)

    # Store ratings comparison
    if "rating" in df.columns:
        ratings = df.groupby("platform_display").agg(
            rating=("rating", "first"),
            products=("name", "count"),
            avg_price=("current_price", "mean"),
        ).reset_index()
        ratings.columns = ["Plataforma", "Rating Tienda", "# Productos", "Precio Promedio"]

        st.markdown("**Comparación de Tiendas**")
        st.dataframe(
            ratings.style.format({
                "Rating Tienda": "{:.1f}",
                "Precio Promedio": "MX${:.0f}",
            }),
            use_container_width=True,
            hide_index=True,
        )

    # ── 4. Full Data Explorer ────────────────────────────────────────────
    st.divider()
    st.markdown(
        '<h4 style="color:{};font-weight:700;">{} Explorador de Datos</h4>'.format(
            TEXT, E_SEARCH),
        unsafe_allow_html=True,
    )

    # Filters
    fc1, fc2 = st.columns(2)
    with fc1:
        sel_platforms = st.multiselect(
            "Filtrar por plataforma",
            options=sorted(df["platform_display"].unique()),
            default=sorted(df["platform_display"].unique()),
        )
    with fc2:
        sel_categories = st.multiselect(
            "Filtrar por categoría",
            options=sorted(df["category"].unique()) if "category" in df.columns else [],
            default=[],
        )

    filtered = df[df["platform_display"].isin(sel_platforms)]
    if sel_categories:
        filtered = filtered[filtered["category"].isin(sel_categories)]

    display_cols = [c for c in [
        "platform_display", "category", "name", "current_price",
        "original_price", "discount_pct", "description",
    ] if c in filtered.columns]

    st.dataframe(
        filtered[display_cols].rename(columns={
            "platform_display": "Plataforma", "category": "Categoría",
            "name": "Producto", "current_price": "Precio",
            "original_price": "P. Original", "discount_pct": "Descuento %",
            "description": "Descripción",
        }),
        use_container_width=True,
        height=400,
        hide_index=True,
    )

# ── Tab 3: Key Findings ─────────────────────────────────────────────────────
with tab_findings:
    # Reuse df from dashboard tab
    try:
        if df.empty:
            raise NameError
    except NameError:
        df, _ = load_competitive_data()

    if df.empty:
        st.warning("No hay datos para generar insights.")
        st.stop()

    # Normalize again in case tab_findings runs first
    if "current_price" in df.columns:
        df["current_price"] = pd.to_numeric(df["current_price"], errors="coerce")
    if "platform" in df.columns and "platform_display" not in df.columns:
        df["platform_display"] = df["platform"].map(
            {"didi_food": "DiDi Food", "rappi": "Rappi", "uber_eats": "Uber Eats"}
        ).fillna(df["platform"])

    findings = []

    # Insight 1: Price leadership
    plat_avg = df.groupby("platform_display")["current_price"].mean()
    cheapest = plat_avg.idxmin()
    most_exp = plat_avg.idxmax()
    diff = plat_avg[most_exp] - plat_avg[cheapest]
    findings.append({
        "title": "Liderazgo en Precios",
        "icon": E_MONEY,
        "finding": "**{}** ofrece los precios más bajos con un promedio de **MX${:.0f}**, "
                   "mientras que **{}** tiene precios **MX${:.0f} más altos** en promedio.".format(
                       cheapest, plat_avg[cheapest], most_exp, diff),
        "recommendation": "Rappi puede posicionarse competitivamente ajustando precios en "
                          "categorías donde la diferencia sea mayor a MX$15.",
        "confidence": "Alta",
    })

    # Insight 2: Discount strategy
    if "discount_pct" in df.columns:
        disc_by_plat = df[df["discount_pct"].notna() & (df["discount_pct"] > 0)].groupby(
            "platform_display").agg(
            count=("discount_pct", "count"),
            avg_disc=("discount_pct", "mean"),
        )
        if not disc_by_plat.empty:
            most_promos = disc_by_plat["count"].idxmax()
            deepest = disc_by_plat["avg_disc"].idxmax() if len(disc_by_plat) > 0 else "N/A"
            findings.append({
                "title": "Estrategia de Descuentos",
                "icon": E_TARGET,
                "finding": "**{}** lidera en descuentos con **{} productos** en promoción "
                           "y un descuento promedio de **{:.0f}%**.".format(
                               most_promos,
                               int(disc_by_plat.loc[most_promos, "count"]),
                               disc_by_plat.loc[most_promos, "avg_disc"]),
                "recommendation": "Implementar una estrategia de bundles/combos para competir "
                                  "sin erosionar márgenes en productos individuales.",
                "confidence": "Alta",
            })

    # Insight 3: Category coverage
    cat_by_plat = df.groupby("platform_display")["category"].nunique()
    broadest = cat_by_plat.idxmax()
    findings.append({
        "title": "Cobertura de Categorías",
        "icon": E_CHART,
        "finding": "**{}** tiene la mayor diversidad de menú con **{} categorías**, "
                   "vs {} en otras plataformas.".format(
                       broadest, cat_by_plat[broadest],
                       ", ".join("{}: {}".format(k, v) for k, v in cat_by_plat.items() if k != broadest)),
        "recommendation": "Incentivar a los restaurantes a listar menús completos en Rappi "
                          "para aumentar el ticket promedio.",
        "confidence": "Media",
    })

    # Insight 4: Products per platform
    prod_counts = df.groupby("platform_display")["name"].count()
    most_prods = prod_counts.idxmax()
    findings.append({
        "title": "Profundidad de Catálogo",
        "icon": E_BOX,
        "finding": "**{}** muestra **{} productos** para el mismo restaurante, "
                   "significativamente más que las otras plataformas ({}).".format(
                       most_prods, prod_counts[most_prods],
                       ", ".join("{}: {}".format(k, v) for k, v in prod_counts.items() if k != most_prods)),
        "recommendation": "Una mayor profundidad de catálogo puede indicar mayor madurez "
                          "de integración con el restaurante o menús más granulares.",
        "confidence": "Media",
    })

    # Insight 5: Rating comparison
    if "rating" in df.columns:
        ratings = df.groupby("platform_display")["rating"].first()
        best_rated = ratings.idxmax()
        findings.append({
            "title": "Percepción del Usuario",
            "icon": E_STAR,
            "finding": "**{}** tiene el rating más alto (**{:.1f}**) para este restaurante, "
                       "vs {} en las demás plataformas.".format(
                           best_rated, ratings[best_rated],
                           ", ".join("{}: {:.1f}".format(k, v) for k, v in ratings.items() if k != best_rated)),
            "recommendation": "Los ratings pueden variar por el servicio de delivery más que "
                              "por la comida. Investigar tiempos de entrega y packaging como "
                              "factores diferenciadores.",
            "confidence": "Media-Alta",
        })

    # Render findings
    for i, f in enumerate(findings, 1):
        st.markdown(
            '<div class="context-section" style="margin-bottom:1rem;">'
            '<h4>{} Insight #{}: {}</h4>'
            '<p>{}</p>'
            '<p><strong>Recomendación:</strong> {}</p>'
            '<p style="font-size:0.8rem;color:{};">Confianza: {} | Datos: McDonald\'s, '
            '{} plataformas, {} ubicaciones</p>'
            '</div>'.format(
                f["icon"], i, f["title"],
                f["finding"], f["recommendation"],
                TEXT_SUB, f["confidence"],
                df["platform_display"].nunique(),
                df["address_zone"].nunique() if "address_zone" in df.columns else 1),
            unsafe_allow_html=True,
        )

# ── Tab 4: Screenshots ───────────────────────────────────────────────────────
with tab_screenshots:
    import datetime

    # Screenshots directory: mounted as /app/screenshots in Docker,
    # or ~/screenshots locally for development.
    _SCREENSHOTS_DOCKER = Path("/app/screenshots")
    _SCREENSHOTS_LOCAL = Path.home() / "screenshots"
    _SCREENSHOTS_DIR = _SCREENSHOTS_DOCKER if _SCREENSHOTS_DOCKER.is_dir() else _SCREENSHOTS_LOCAL

    PLATFORM_INFO = {
        "rappi": {"label": "Rappi", "color": "#FF441F", "prefix": "rappi_screen_"},
        "didi": {"label": "DiDi Food", "color": "#FF6633", "prefix": "didi_screen_"},
        "uber": {"label": "Uber Eats", "color": "#06C167", "prefix": "uber_screen_"},
    }

    st.markdown(
        '<p style="font-size:0.82rem;color:{};margin-bottom:1rem;">'
        'Capturas tomadas automáticamente al final de cada scraper NutJS. '
        'Se guardan en <code>~/screenshots/</code> en la VM y se montan en Docker '
        'como <code>/app/screenshots</code> (solo lectura).</p>'.format(TEXT_SUB),
        unsafe_allow_html=True,
    )

    if not _SCREENSHOTS_DIR.is_dir():
        st.info(
            "No se encontró el directorio de capturas en `{}` ni en `{}`. "
            "Ejecuta el pipeline para generar las primeras capturas.".format(
                _SCREENSHOTS_DOCKER, _SCREENSHOTS_LOCAL)
        )
    else:
        # Collect all screenshot files
        all_imgs = sorted(_SCREENSHOTS_DIR.glob("*.jpg")) + sorted(_SCREENSHOTS_DIR.glob("*.png"))

        if not all_imgs:
            st.info(
                "El directorio `{}` existe pero no contiene capturas todavía. "
                "Ejecuta el pipeline primero.".format(_SCREENSHOTS_DIR)
            )
        else:
            # Build a dict: address_number → {platform: path}
            addr_map: dict = {}
            for img_path in all_imgs:
                fname = img_path.name  # e.g. rappi_screen_3.jpg
                for plat_key, info in PLATFORM_INFO.items():
                    prefix = info["prefix"]
                    if fname.startswith(prefix):
                        addr_num = fname[len(prefix):].split(".")[0]
                        if addr_num not in addr_map:
                            addr_map[addr_num] = {}
                        addr_map[addr_num][plat_key] = img_path

            if not addr_map:
                st.warning("No se encontraron capturas con el formato esperado (rappi_screen_N.jpg, etc.).")
            else:
                # Address selector
                addr_options = sorted(addr_map.keys(), key=lambda x: int(x) if x.isdigit() else 0)
                sel_addr = st.selectbox(
                    "Dirección (número)",
                    options=addr_options,
                    format_func=lambda n: "Dirección #{}".format(n),
                )

                st.markdown("---")
                plats_for_addr = addr_map[sel_addr]

                if not plats_for_addr:
                    st.info("No hay capturas para la dirección #{}.".format(sel_addr))
                else:
                    cols = st.columns(len(plats_for_addr))
                    for col, (plat_key, img_path) in zip(cols, plats_for_addr.items()):
                        info = PLATFORM_INFO[plat_key]
                        mtime = datetime.datetime.fromtimestamp(img_path.stat().st_mtime)
                        size_kb = img_path.stat().st_size / 1024
                        with col:
                            st.markdown(
                                '<p style="font-weight:700;color:{};font-size:0.95rem;margin-bottom:0.3rem;">'
                                '{}</p>'
                                '<p style="font-size:0.75rem;color:{};">{} · {:.0f} KB</p>'.format(
                                    info["color"], info["label"],
                                    TEXT_SUB,
                                    mtime.strftime("%Y-%m-%d %H:%M"),
                                    size_kb,
                                ),
                                unsafe_allow_html=True,
                            )
                            st.image(str(img_path), use_column_width=True)
                            with open(img_path, "rb") as img_file:
                                st.download_button(
                                    label="\U0001f4e5 Descargar",
                                    data=img_file,
                                    file_name=img_path.name,
                                    mime="image/jpeg",
                                    use_container_width=True,
                                    key="dl_{}_{}".format(plat_key, sel_addr),
                                )

                # Summary table
                st.markdown("---")
                st.markdown(
                    '<p style="font-size:0.78rem;color:{};text-transform:uppercase;'
                    'letter-spacing:1px;font-weight:600;margin-bottom:0.5rem;">'
                    'TODAS LAS CAPTURAS DISPONIBLES</p>'.format(TEXT_SUB),
                    unsafe_allow_html=True,
                )
                summary_rows = []
                for addr_num in addr_options:
                    for plat_key, img_path in addr_map[addr_num].items():
                        mtime = datetime.datetime.fromtimestamp(img_path.stat().st_mtime)
                        summary_rows.append({
                            "Dirección": "Dir. #{}".format(addr_num),
                            "Plataforma": PLATFORM_INFO[plat_key]["label"],
                            "Archivo": img_path.name,
                            "Tamaño (KB)": round(img_path.stat().st_size / 1024, 1),
                            "Última captura": mtime.strftime("%Y-%m-%d %H:%M"),
                        })
                if summary_rows:
                    st.dataframe(
                        pd.DataFrame(summary_rows),
                        use_container_width=True,
                        hide_index=True,
                    )
