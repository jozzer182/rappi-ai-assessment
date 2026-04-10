# Rappi AI Engineer Assessment

**Candidato:** José Zarabanda  
**Demo en vivo:** [http://34.172.81.124:8501](http://34.172.81.124:8501)

---

## Demos

### Caso 1 — Bot Conversacional + Insights Automáticos

![Caso 1 — Análisis Inteligente](vid/caso1.gif)

### Caso 2 — Dashboard de Inteligencia Competitiva

![Caso 2 — Inteligencia Competitiva](vid/caso2.gif)

### Caso 2 — Scraping con IA Agéntica (OpenClaw en VM)

![Caso 2 — OpenClaw en VM](vid/caso2_vm.gif)

---

## Casos Técnicos

| Caso                                             | Peso | Descripción                                                                                  | README                                                       |
| ------------------------------------------------ | ---- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| **Caso 1 — Análisis Inteligente de Operaciones** | 70%  | Bot conversacional + insights automáticos sobre métricas operacionales de Rappi              | [case_1_operations/README.md](case_1_operations/README.md)   |
| **Caso 2 — Inteligencia Competitiva**            | 30%  | Scraping con IA agéntica de McDonald's en Rappi, DiDi Food y Uber Eats (20 direcciones CDMX) | [case_2_competitive/README.md](case_2_competitive/README.md) |

---

## Stack Tecnológico

- **LLM:** Anthropic Claude Sonnet 4 (API directa)
- **Motores de análisis:** PandasAI (code-gen) + LangGraph (grafo multi-agente)
- **Scraping:** OpenClaw + Playwright CDP + Chrome con proxy MX
- **UI:** Streamlit + Plotly
- **Base de datos:** Google Cloud Firestore
- **Infraestructura:** GCE VM (e2-standard-2), Docker, Firebase Hosting
- **Exportación:** CSV + PDF (ReportLab)

---

## Estructura del Proyecto

```
├── Home.py                              # Landing page Streamlit
├── Dockerfile
├── requirements.txt
│
├── case_1_operations/                   # Caso 1 — Bot + Insights
│   ├── README.md                        # ← Documentación completa del caso
│   ├── data/                            # Dataset Excel (métricas + órdenes)
│   └── src/                             # 15 módulos (~4,700 líneas)
│       ├── pandasai_engine.py           #   Motor PandasAI
│       ├── langgraph_engine.py          #   Motor LangGraph
│       ├── langgraph_graph.py           #   StateGraph: classify → execute → generate
│       ├── langgraph_tools.py           #   5 herramientas deterministas
│       ├── insights_calculator.py       #   Anomalías, tendencias, benchmarking, correlaciones
│       ├── insights_reporter.py         #   Oportunidades con Claude
│       ├── chart_builder.py             #   Auto-detección de gráficos Plotly
│       ├── export_manager.py            #   CSV + PDF profesional
│       └── ...                          #   Data layer + UI components
│
├── case_2_competitive/                  # Caso 2 — Inteligencia Competitiva
│   ├── README.md                        # ← Documentación completa del caso
│   ├── skills/                          # 4 skills de OpenClaw (scraping con IA)
│   ├── scrapers/                        # Parsers HTML → datos estructurados
│   ├── analysis/                        # Scripts de análisis
│   └── data_raw/                        # HTML crudo descargado
│
├── pages/                               # Páginas Streamlit
│   ├── 1_Case_1_Intelligent_Analysis.py
│   └── 2_Case_2_Competitive_Intelligence.py
│
├── docs/                                # Documentos del caso técnico
├── scripts/                             # Scripts de deploy
└── tests/                               # Tests unitarios
```

---

## Ejecución Local

```bash
# 1. Clonar e instalar
git clone <repo-url>
cd rappi-ai-assessment
pip install -r requirements.txt

# 2. Configurar API key
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env

# 3. Ejecutar
streamlit run Home.py
# → http://localhost:8501
```

## Docker

```bash
docker build -t rappi-ai .
docker run -p 8501:8501 -e ANTHROPIC_API_KEY=sk-ant-... rappi-ai
```

---

Para documentación detallada de cada caso, consultar los READMEs individuales:

- **[Caso 1 — Análisis Inteligente](case_1_operations/README.md):** Arquitectura dual-engine, bot conversacional, insights automáticos, visualización, exportación.
- **[Caso 2 — Inteligencia Competitiva](case_2_competitive/README.md):** Scraping con IA agéntica, OpenClaw skills, parser unificado, Firestore, dashboard comparativo.
