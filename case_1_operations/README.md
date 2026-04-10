# Caso 1 — Sistema de Análisis Inteligente para Operaciones

## Índice

1. [Resumen Ejecutivo](#resumen-ejecutivo)
2. [Requerimientos del Caso vs Implementación](#requerimientos-del-caso-vs-implementación)
3. [Arquitectura del Sistema](#arquitectura-del-sistema)
4. [Bot Conversacional de Datos (70%)](#bot-conversacional-de-datos)
5. [Sistema de Insights Automáticos (30%)](#sistema-de-insights-automáticos)
6. [Datasets y Diccionario de Métricas](#datasets-y-diccionario-de-métricas)
7. [Motores de Análisis Intercambiables](#motores-de-análisis-intercambiables)
8. [Visualización y Exportación](#visualización-y-exportación)
9. [Interfaz de Usuario (Streamlit)](#interfaz-de-usuario)
10. [Reproducibilidad — Guía para Evaluadores](#reproducibilidad)
11. [Estructura de Archivos](#estructura-de-archivos)

---

## Resumen Ejecutivo

Sistema de analítica conversacional impulsado por IA que permite a stakeholders no técnicos interactuar con datasets operacionales de Rappi usando **lenguaje natural**. Combina dos componentes principales:

1. **Bot Conversacional (70%):** Acepta preguntas en español sobre métricas operacionales y responde con datos concretos, gráficos interactivos y sugerencias de seguimiento. Ofrece **dos motores intercambiables** (PandasAI y LangGraph) que el usuario puede alternar en tiempo real.

2. **Sistema de Insights Automáticos (30%):** Genera reportes ejecutivos con anomalías, tendencias preocupantes, benchmarking entre zonas, correlaciones y oportunidades de negocio — todo con un clic.

**Stack tecnológico:**

- **LLM:** Anthropic Claude Sonnet 4 (vía API directa)
- **Motores:** PandasAI (code-gen dinámico) + LangGraph (grafo multi-agente con estado)
- **UI:** Streamlit con diseño responsivo y branding Rappi
- **Visualización:** Plotly (gráficos interactivos) + auto-detección de tipo de gráfico
- **Exportación:** CSV (con BOM UTF-8) + PDF profesional con ReportLab
- **Datos:** Excel (.xlsx) con 2 hojas — métricas operacionales + volumen de órdenes
- **Infraestructura:** Docker + GCE VM (desplegado en `http://34.172.81.124:8501`)

---

## Requerimientos del Caso vs Implementación

### Bot Conversacional de Datos (Peso: 70%)

| Requerimiento                           | Estado | Implementación                                               |
| --------------------------------------- | ------ | ------------------------------------------------------------ |
| Consultas NLP sobre datos operacionales | ✅     | Ambos motores aceptan preguntas en español natural           |
| Filtrado por zona, país, ciudad, tipo   | ✅     | `DataTools.filter_zones()` con 7 parámetros de filtro        |
| Comparaciones entre grupos              | ✅     | `DataTools.compare_groups()` por ZONE_TYPE, COUNTRY, etc.    |
| Análisis de tendencias temporales       | ✅     | `DataTools.analyze_trend()` con regresión lineal L8W→L0W     |
| Agregaciones (promedio, suma, max, min) | ✅     | `DataTools.aggregate_metric()` con 5 funciones de agregación |
| Análisis multivariable                  | ✅     | `DataTools.find_multivariable_zones()` con percentiles       |
| Contexto de negocio en respuestas       | ✅     | Schema description inyectado en cada prompt de Claude        |
| Sugerencias proactivas de follow-up     | ✅     | 2-3 preguntas sugeridas al final de cada respuesta           |
| Memoria conversacional                  | ✅     | LangGraph mantiene historial de últimas 8 interacciones      |
| Visualización de datos (bonus)          | ✅     | ChartBuilder auto-detecta tipo + genera Plotly interactivo   |
| Exportación CSV/PDF (bonus)             | ✅     | ExportManager con CSV (BOM) + PDF profesional con ReportLab  |

### Sistema de Insights Automáticos (Peso: 30%)

| Requerimiento                                     | Estado | Implementación                                                           |
| ------------------------------------------------- | ------ | ------------------------------------------------------------------------ |
| Anomalías (cambios >10% semana a semana)          | ✅     | `InsightsCalculator.find_anomalies()` — top 10 cambios L1W→L0W           |
| Tendencias preocupantes (3+ semanas consecutivas) | ✅     | `InsightsCalculator.find_concerning_trends()` — deterioro/mejora L2W→L0W |
| Benchmarking entre zonas similares                | ✅     | `InsightsCalculator.find_benchmarking()` — percentiles por ZONE_TYPE     |
| Correlaciones entre métricas                      | ✅     | `InsightsCalculator.find_correlations()` — Pearson con scipy             |
| Oportunidades de negocio                          | ✅     | `InsightsReporter._get_opportunities()` — Claude genera 3-5 acciones     |
| Reporte ejecutivo estructurado                    | ✅     | Resumen + detalle + recomendaciones renderizado en Streamlit             |
| Exportable en PDF                                 | ✅     | Botón "Reporte PDF" con formatting profesional                           |

---

## Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Streamlit UI                                │
│  ┌──────────────┐  ┌──────────────────┐  ┌────────────────────┐    │
│  │   Tab 1:     │  │     Tab 2:       │  │      Tab 3:        │    │
│  │  Contexto    │  │ Bot Conversacional│  │ Insights Automáticos│   │
│  └──────────────┘  └────────┬─────────┘  └─────────┬──────────┘    │
│                             │                      │                │
│                    ┌────────▼────────┐     ┌───────▼────────┐      │
│                    │ Engine Selector │     │InsightsReporter │      │
│                    │ (toggle en UI)  │     │  (1 click)     │      │
│                    └───┬────────┬────┘     └───────┬────────┘      │
└────────────────────────┼────────┼──────────────────┼────────────────┘
                         │        │                  │
              ┌──────────▼──┐  ┌──▼───────────┐  ┌──▼──────────────┐
              │  PandasAI   │  │  LangGraph   │  │InsightsCalculator│
              │   Engine    │  │   Engine     │  │  (determinista) │
              │             │  │              │  │                 │
              │ ClaudeWrapper│ │ StateGraph:  │  │ find_anomalies()│
              │ → code-gen  │  │ classify →   │  │ find_trends()  │
              │ → execute   │  │ execute →    │  │ find_benchmark()│
              │             │  │ generate     │  │ find_correl()  │
              └──────┬──────┘  └──────┬───────┘  └────────────────┘
                     │               │
                     └───────┬───────┘
                             │
                    ┌────────▼────────┐
                    │ChartCoordinator │
                    │  + ChartBuilder │
                    │  + ExportManager│
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   DataLoader    │
                    │   (fachada)     │
                    ├─────────────────┤
                    │  DataCleaner    │
                    │  ExcelReader    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  Excel (.xlsx)  │
                    │  2 hojas:       │
                    │  • Métricas     │
                    │  • Órdenes      │
                    └─────────────────┘
```

### Pipeline de Datos

```
Excel (.xlsx)
    ↓
ExcelReader        → lee hojas crudas con openpyxl
    ↓
DataCleaner        → normaliza columnas, convierte tipos, añade WEEK_TREND/WEEK_AVG
    ↓
DataLoader         → fachada pública con filter(), get_schema_description()
    ↓
Engines / Insights → consumen DataLoader, nunca las capas interiores
```

### Decisiones de Diseño Clave

1. **Arquitectura dual-engine:** PandasAI genera código Python dinámico (más flexible, menos predecible); LangGraph usa herramientas deterministas con grafo de estado (más controlable, más trazable). Ambos comparten la misma interfaz `ask() → dict`, haciendo el swap invisible para la UI.

2. **Insights deterministas primero, LLM después:** `InsightsCalculator` hace toda la matemática sin LLM (anomalías, tendencias, correlaciones). Solo `InsightsReporter` usa Claude para interpretar los hallazgos y generar oportunidades de negocio — esto garantiza que los números sean siempre reproducibles.

3. **Visualización auto-detectada:** `ChartBuilder` infiere el tipo de gráfico óptimo (line, bar, scatter, heatmap) a partir del intent del engine + keywords de la pregunta + estructura del DataFrame, sin que el usuario lo especifique.

4. **Contrato de respuesta unificado:** Ambos engines retornan exactamente el mismo dict `{success, answer, data, chart_path, chart_data, error, engine}`, para que `handle_user_input()` y la UI no necesiten saber qué engine está activo.

---

## Bot Conversacional de Datos

### Capacidades de Análisis

El bot soporta **5 tipos de consulta** clasificados automáticamente por Claude:

| Intent          | Ejemplo de Pregunta                                                | Herramienta                  |
| --------------- | ------------------------------------------------------------------ | ---------------------------- |
| `filter`        | "¿Cuáles son las 5 zonas con mayor Lead Penetration?"              | `filter_zones()`             |
| `compare`       | "Compara Perfect Orders entre zonas Wealthy vs Non Wealthy"        | `compare_groups()`           |
| `trend`         | "¿Cómo ha evolucionado Gross Profit UE las últimas 8 semanas?"     | `analyze_trend()`            |
| `aggregate`     | "¿Cuál es el promedio de Pro Adoption por país?"                   | `aggregate_metric()`         |
| `multivariable` | "¿Qué zonas tienen alto Lead Penetration pero bajo Perfect Order?" | `find_multivariable_zones()` |

### Flujo de una Consulta (LangGraph)

```
Usuario: "Top 5 zonas con mejor Perfect Orders"
    │
    ▼
[1] node_classify_intent     → Claude clasifica: intent="filter", params={metric="Perfect Orders", top_n=5}
    │
    ▼
[2] _fuzzy_match_metric      → difflib valida "Perfect Orders" contra métricas del schema
    │
    ▼
[3] node_execute_tool         → filter_zones(metric="Perfect Orders", top_n=5, sort_by="L0W")
    │
    ▼
[4] node_generate_response   → Claude redacta respuesta en español con cifras del resultado
    │                          + genera 2-3 sugerencias de follow-up
    ▼
[5] ChartCoordinator         → detecta chart_type="bar", construye Plotly Figure
    │
    ▼
[6] UI                       → Renderiza respuesta + gráfico interactivo + botones CSV/PDF
```

Si el paso [3] falla → `node_handle_error` genera respuesta amigable con sugerencias.

### Memoria Conversacional

El motor LangGraph mantiene un historial circular de las últimas **8 interacciones** (pregunta + respuesta truncada a 200 chars). Este historial se inyecta en el prompt de `node_generate_response` para dar contexto temporal:

```
Historial reciente:
- Q: ¿Cuáles son las 5 zonas con mayor Lead Penetration?
  A: Las 5 zonas con mayor Lead Penetration en la semana actual (L0W) son...
```

### Fuzzy Matching de Métricas

El usuario puede escribir nombres de métricas de forma aproximada. `_fuzzy_match_metric()` usa `difflib.get_close_matches()` con `cutoff=0.4` para encontrar la métrica real más cercana en el schema:

```
"lead penetration" → "Lead Penetration"
"perfect order"    → "Perfect Orders"
"gross profit"     → "Gross Profit UE"
```

---

## Sistema de Insights Automáticos

### Arquitectura de 2 Capas

```
InsightsCalculator (capa 1 — determinista, sin LLM)
    │
    ├── find_anomalies()          → cambios % > 10% entre L1W y L0W
    ├── find_concerning_trends()  → 3 semanas consecutivas deteriorando/mejorando
    ├── find_benchmarking()       → ranking por percentiles dentro de ZONE_TYPE
    └── find_correlations()       → Pearson entre pares de métricas con scipy
    │
    ▼
InsightsReporter (capa 2 — enriquece con Claude)
    │
    ├── Orquesta las 4 funciones del calculator
    ├── Construye summary de hallazgos (~200 palabras)
    ├── Llama a Claude para generar 3-5 oportunidades de negocio
    └── Retorna dict estructurado para la UI
```

### Detalle de Cada Insight

#### Anomalías

- **Umbral:** cambio porcentual > 10% entre L1W (semana pasada) y L0W (semana actual)
- **Cálculo:** `((L0W - L1W) / |L1W|) × 100`
- **Output:** Top 10 anomalías ordenadas por `|change_pct|` descendente
- **Campos:** `{zone, metric, country, l1w, l0w, change_pct, direction}`

#### Tendencias Preocupantes

- **Umbral:** 3 semanas consecutivas (L2W → L1W → L0W) con valores estrictamente decrecientes
- **Clasificación:** `deteriorating` (↓↓↓) o `improving` (↑↑↑)
- **Campos:** `{zone, metric, country, values: [L2W, L1W, L0W], trend}`

#### Benchmarking

- **Método:** Percentil 25/75 dentro de cada `ZONE_TYPE` usando `scipy.stats.percentileofscore`
- **Objetivo:** Identificar zonas que divergen significativamente de sus pares del mismo tipo
- **Campos:** `{zone, metric, zone_type, l0w, percentile_rank}`

#### Correlaciones

- **Método:** Pearson (correlación lineal) entre todos los pares de métricas (L0W)
- **Umbral:** `|r| > 0.5` para reportar
- **Campos:** `{metric_a, metric_b, correlation, strength}`

#### Oportunidades de Negocio (Claude)

- **Input:** Resumen de anomalías + tendencias (~200 palabras)
- **Prompt:** "Identify 3-5 actionable business opportunities"
- **Output:** `[{title, finding, impact, recommendation}]`
- **Fallback:** Si Claude falla, el reporte se entrega sin oportunidades + `opportunities_error`

### Reporte Ejecutivo

El reporte generado incluye:

```
{
  "generated_at": "2025-01-15T...",
  "summary": {
    "total_zones": 150,
    "anomalies_detected": 10,
    "concerning_trends": 8,
    "report_period": "L8W → L0W"
  },
  "anomalies": [...],
  "concerning_trends": {"deteriorating": [...], "improving": [...]},
  "benchmarking": {...},
  "correlations": [...],
  "opportunities": [...],
  "opportunities_error": null
}
```

---

## Datasets y Diccionario de Métricas

### Fuente de Datos

Archivo Excel con 2 hojas:

| Hoja     | Descripción                     | Columnas Clave                                                       |
| -------- | ------------------------------- | -------------------------------------------------------------------- |
| Métricas | Métricas operacionales por zona | COUNTRY, CITY, ZONE, ZONE_TYPE, ZONE_PRIORITIZATION, METRIC, L8W…L0W |
| Órdenes  | Volumen de órdenes por zona     | COUNTRY, CITY, ZONE, L8W…L0W                                         |

### Columnas Temporales

9 semanas consecutivas: `L8W` (más antigua) → `L0W` (más reciente)

| Columna    | Significado                                              |
| ---------- | -------------------------------------------------------- |
| L8W        | Hace 8 semanas                                           |
| L7W–L1W    | Semanas intermedias                                      |
| L0W        | Semana actual (más reciente)                             |
| WEEK_TREND | L0W − L8W (cambio neto en el período) — columna derivada |
| WEEK_AVG   | Promedio de las 9 semanas — columna derivada             |

`WEEK_TREND > 0` = mejora en el período. `WEEK_TREND < 0` = deterioro.

### Diccionario de Métricas

| Métrica                     | Definición                                                  |
| --------------------------- | ----------------------------------------------------------- |
| Lead Penetration            | Tiendas habilitadas / (total leads + habilitadas + salidas) |
| Perfect Orders              | Órdenes sin cancelaciones ni demora / total órdenes         |
| Gross Profit UE             | Margen bruto / total órdenes                                |
| Pro Adoption                | Usuarios Pro / total usuarios                               |
| MLTV Top Verticals Adoption | Usuarios con órdenes en múltiples verticales                |
| Turbo Adoption              | Usuarios Turbo / usuarios con Turbo disponible              |
| Non-Pro PTC > OP            | Conversión no-Pro "Proceed to Checkout" → "Order Placed"    |

### Clasificación de Zonas

- **ZONE_TYPE:** Wealthy, Non Wealthy (segmentos socioeconómicos)
- **ZONE_PRIORITIZATION:** High Priority, Medium Priority, Low Priority

---

## Motores de Análisis Intercambiables

### Motor PandasAI

```
Pregunta del usuario
    ↓
BUSINESS_CONTEXT_TEMPLATE    → inyecta schema + diccionario de métricas
    ↓
ClaudeWrapper.call()         → Claude genera código Python/Pandas
    ↓
SmartDatalake.chat()         → PandasAI ejecuta el código sobre los DataFrames
    ↓
_build_success_response()    → normaliza resultado a dict estándar
```

- **Modelo:** Claude Sonnet 4.5 (vía `ClaudeWrapper` custom)
- **Timeout:** 45 segundos por consulta
- **Ventaja:** Puede responder preguntas arbitrarias generando código ad-hoc
- **Limitación:** Menos predecible — el código generado puede fallar

### Motor LangGraph

```
Pregunta del usuario
    ↓
node_classify_intent()    → Claude clasifica intención + extrae parámetros
    ↓
_fuzzy_match_metric()     → Valida nombres de métricas con difflib
    ↓
node_execute_tool()       → Ejecuta herramienta determinista (filter/compare/trend/aggregate/multivariable)
    ↓
node_generate_response()  → Claude redacta respuesta + sugerencias de follow-up
    ↓
_extract_chart_data()     → Prepara datos para visualización
```

- **Modelo:** Claude Sonnet 4 (clasificación + generación de respuesta)
- **Grafo:** `StateGraph` con 4 nodos: `classify → execute → generate → END` (rama a `handle_error` si execute falla)
- **Ventaja:** Resultados deterministas y trazables — cada paso del grafo es inspeccionable
- **Limitación:** Solo soporta los 5 tipos de consulta predefinidos

### Comparación

| Aspecto                | PandasAI                        | LangGraph                                       |
| ---------------------- | ------------------------------- | ----------------------------------------------- |
| Flexibilidad           | Alta (genera código arbitrario) | Media (5 intents predefinidos)                  |
| Determinismo           | Bajo (código generado varía)    | Alto (herramientas deterministas)               |
| Trazabilidad           | Baja                            | Alta (cada nodo del grafo es observable)        |
| Velocidad              | ~5-15s (code-gen + ejecución)   | ~3-8s (clasificación + herramienta + respuesta) |
| Memoria conversacional | No                              | Sí (últimas 8 interacciones)                    |
| Follow-ups             | No                              | Sí (2-3 sugerencias por respuesta)              |
| Chart data             | No                              | Sí (extrae datos estructurados para Plotly)     |

---

## Visualización y Exportación

### Auto-Detección de Gráficos (ChartBuilder)

El sistema selecciona el tipo de gráfico automáticamente siguiendo esta prioridad:

1. **Intent del engine** (si LangGraph): `trend→line`, `compare→bar`, `multivariable→scatter`
2. **Keywords** en la pregunta: "evolución"→line, "top"/"ranking"→bar, "correlación"→scatter
3. **Estructura del DataFrame:** ≥3 columnas de semana → line, default → bar

| Tipo      | Cuándo se Usa                         | Ejemplo                            |
| --------- | ------------------------------------- | ---------------------------------- |
| `line`    | Tendencias temporales (L8W→L0W)       | Evolución de Perfect Orders        |
| `bar`     | Rankings, comparaciones, agregaciones | Top 5 zonas por Lead Penetration   |
| `scatter` | Correlaciones entre 2 métricas        | Lead Penetration vs Perfect Orders |
| `heatmap` | Distribuciones y matrices             | Mapa de calor por zona × métrica   |

### Exportación

| Formato | Contenido                                                         | Método                   |
| ------- | ----------------------------------------------------------------- | ------------------------ |
| **CSV** | DataFrame del resultado, UTF-8 con BOM (compatible Excel)         | `ExportManager.to_csv()` |
| **PDF** | Título + pregunta + respuesta + tabla + gráfico (PNG vía kaleido) | `ExportManager.to_pdf()` |

El PDF usa **ReportLab** (sin dependencias de sistema como weasyprint) y parsea markdown a elementos tipográficos, incluyendo tablas inline con headers naranjas estilo Rappi.

---

## Interfaz de Usuario

### Tabs

La página principal (`pages/1_Case_1_Intelligent_Analysis.py`) tiene **3 tabs:**

| Tab                       | Contenido                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| **Contexto del Problema** | Descripción del caso de negocio + botones de descarga (caso técnico .docx + dataset .xlsx) |
| **Bot Conversacional**    | Selector de motor + sugerencias + chat interactivo con gráficos y exportación              |
| **Insights Automáticos**  | Botón "Generar Reporte" + renderizado del reporte ejecutivo + exportación PDF/CSV          |

### Componentes Reutilizables

- `render_chat_message()` — Renderiza mensaje con markdown + gráfico Plotly + botones de descarga
- `render_engine_sidebar()` — Selector de motor de análisis
- `render_insights_report()` — Renderiza las 5 secciones del reporte ejecutivo
- `render_suggestions_buttons()` — Botones de sugerencias de follow-up

### Diseño

- Font: Inter (Google Fonts)
- Colores: Naranja Rappi (`#FF441F`), Dark (`#1A1A2E`), Grey (`#6B7280`)
- Sidebar oculto por CSS (navegación por top bar)
- Emojis animados via Noto Emoji de Google (webp)

---

## Reproducibilidad

### Prerequisitos

- Python 3.10+
- Clave API de Anthropic (`ANTHROPIC_API_KEY`)

### Instalación Local

```bash
# 1. Clonar repositorio
git clone <repo-url>
cd rappi-ai-assessment

# 2. Crear entorno virtual
python -m venv .venv
source .venv/bin/activate  # Linux/Mac
# .venv\Scripts\activate   # Windows

# 3. Instalar dependencias
pip install -r requirements.txt

# 4. Configurar API key
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env

# 5. Verificar que el dataset esté en su lugar
ls case_1_operations/data/
# → Sistema de Análisis Inteligente para Operaciones Rappi - Dummy Data (2).xlsx

# 6. Ejecutar la aplicación
streamlit run Home.py
# → Navegar a http://localhost:8501 → Caso 1
```

### Docker

```bash
docker build -t rappi-ai .
docker run -p 8501:8501 -e ANTHROPIC_API_KEY=sk-ant-... rappi-ai
```

### Tests

```bash
# Tests del motor LangGraph
python -m pytest tests/test_langgraph.py -v

# Tests del motor PandasAI
python -m pytest tests/test_pandasai.py -v

# Tests de exportación de gráficos
python -m pytest tests/test_charts_export.py -v
```

---

## Estructura de Archivos

```
case_1_operations/
│
├── README.md                          ← Este archivo
├── app.py                             ← Placeholder (UI delegada a pages/)
│
├── data/
│   └── ...Dummy Data (2).xlsx         ← Dataset original (2 hojas: métricas + órdenes)
│
├── outputs/                           ← Directorio para outputs generados
│
└── src/
    ├── __init__.py                    ← Exports públicos del paquete
    │
    ├── excel_reader.py        (89L)   ← I/O: lee hojas del Excel con openpyxl
    ├── data_cleaner.py       (192L)   ← Normaliza columnas, tipos, columnas derivadas
    ├── data_loader.py        (175L)   ← Fachada pública: filter(), get_schema_description()
    │
    ├── pandasai_engine.py    (203L)   ← Motor 1: PandasAI + ClaudeWrapper → code-gen
    ├── pandasai_llm_wrapper.py(108L)  ← Adaptador PandasAI ↔ Anthropic Claude
    │
    ├── langgraph_engine.py   (153L)   ← Motor 2: fachada del grafo LangGraph
    ├── langgraph_graph.py    (312L)   ← StateGraph: classify → execute → generate
    ├── langgraph_tools.py    (266L)   ← 5 herramientas deterministas de análisis
    │
    ├── insights_calculator.py(322L)   ← Insights deterministas (sin LLM): anomalías, tendencias, etc.
    ├── insights_reporter.py  (155L)   ← Orquesta calculator + Claude para oportunidades
    │
    ├── chart_builder.py      (261L)   ← Auto-detecta y construye gráficos Plotly
    ├── chart_coordinator.py  (108L)   ← Puente entre engines → ChartBuilder → ExportManager
    ├── export_manager.py     (524L)   ← CSV + PDF profesional con ReportLab
    │
    ├── ui_components.py      (280L)   ← Componentes reutilizables de Streamlit
    └── ui_export_components.py(125L)  ← Sub-componentes de gráficos y descargas

pages/
└── 1_Case_1_Intelligent_Analysis.py (441L)  ← Página principal de Streamlit (3 tabs)

tests/
├── test_langgraph.py                  ← Tests del motor LangGraph
├── test_pandasai.py                   ← Tests del motor PandasAI
└── test_charts_export.py              ← Tests de exportación de gráficos
```

**Total:** ~4,700 líneas de código funcional.
