"""
FILE: langgraph_graph.py
PURPOSE: Define y compila el grafo LangGraph con sus nodos y transiciones.
         Cada nodo es una función pura que recibe y retorna GraphState.
ROLE IN PROJECT: Cerebro del LangGraph Engine. Orquesta: clasificar intención
                 → ejecutar herramienta → generar respuesta en lenguaje natural.
KEY CLASSES/FUNCTIONS: GraphState (TypedDict), build_graph() → CompiledGraph,
                       node_classify_intent(), node_execute_tool(),
                       node_generate_response(), node_handle_error()
DEPENDENCIES: langgraph_tools.py (DataTools, TOOL_REGISTRY), data_loader.py
AI MAINTENANCE NOTES: El flujo es lineal: classify→execute→generate→END,
                      con rama a handle_error si execute falla.
                      Para añadir un nuevo nodo, regístralo en build_graph() y
                      actualiza las conditional_edges. MAX_GRAPH_ITERATIONS=10
                      previene ciclos infinitos.
"""

import json
import difflib
from typing import TypedDict, Optional
from functools import partial

import anthropic
from langgraph.graph import StateGraph, END

from .langgraph_tools import DataTools, TOOL_REGISTRY


# ── STATE ──────────────────────────────────────────────────────────


class GraphState(TypedDict):
    question: str
    intent: str
    intent_params: dict
    tool_result: dict
    final_answer: str
    error: Optional[str]
    chart_data: Optional[dict]
    suggested_followups: list
    conversation_history: list


# ── PROMPTS ────────────────────────────────────────────────────────

CLASSIFY_INTENT_PROMPT = """Eres un clasificador de intención para un bot de análisis de operaciones de Rappi.
Dada una pregunta del usuario y el esquema del dataset, retorna un JSON con la intención y parámetros.

Intenciones disponibles:
- "filter": buscar, listar o rankear zonas con filtros. Params: metric, country, city, zone, zone_type, prioritization, top_n, sort_by, ascending.
- "compare": comparar grupos (ej: Wealthy vs Non Wealthy). Params: metric, group_by, weeks.
- "trend": analizar evolución temporal de una métrica. Params: metric, zone, country.
- "aggregate": calcular estadísticas agregadas (promedio, suma, etc.). Params: metric, agg_func (mean|sum|max|min|count), group_by.
- "multivariable": encontrar zonas donde una métrica es alta y otra baja. Params: metric_high, metric_low, threshold.

Reglas:
1. Si la pregunta menciona "top", "mejores", "peores", "ranking" → intent="filter" con top_n.
2. Si menciona "comparar", "vs", "entre" → intent="compare".
3. Si menciona "evolución", "tendencia", "últimas semanas" → intent="trend".
4. Si menciona "promedio", "total", "por país" sin comparación → intent="aggregate".
5. Si menciona dos métricas y busca intersección → intent="multivariable".
6. Si menciona "deterioro" o "caída" → intent="trend".
7. Si no puedes determinar → intent="filter" con params vacíos.

Dataset:
{schema_desc}

Pregunta: {question}

Responde SOLO un JSON válido, sin texto adicional:
{{"intent": "...", "params": {{...}}}}"""

GENERATE_RESPONSE_PROMPT = """Eres un analista de datos de Rappi. Responde en español usando markdown.
Incluye cifras concretas del resultado. Máximo 300 palabras.
Si los datos están vacíos, sugiere alternativas.

Contexto del dataset:
{schema_desc}

Pregunta del usuario: {question}

Historial reciente:
{history}

Resultado del análisis:
{tool_result}

Al final incluye una sección:
### Sugerencias
- (2 o 3 preguntas de seguimiento relevantes)"""


# ── NODES ──────────────────────────────────────────────────────────


def node_classify_intent(state: GraphState, claude_client, schema_desc: str) -> dict:
    """Clasifica intención con Claude. Fuzzy-match sobre métricas reales."""
    prompt = CLASSIFY_INTENT_PROMPT.format(
        schema_desc=schema_desc, question=state["question"],
    )
    response = claude_client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=300,
        messages=[{"role": "user", "content": prompt}],
    )
    text = response.content[0].text.strip()

    try:
        parsed = json.loads(text)
    except json.JSONDecodeError:
        start = text.find("{")
        end = text.rfind("}") + 1
        if start >= 0 and end > start:
            try:
                parsed = json.loads(text[start:end])
            except json.JSONDecodeError:
                parsed = {"intent": "filter", "params": {}}
        else:
            parsed = {"intent": "filter", "params": {}}

    intent = parsed.get("intent", "filter")
    params = parsed.get("params", {})

    if intent not in TOOL_REGISTRY:
        intent = "filter"

    if "metric" in params and params["metric"]:
        params["metric"] = _fuzzy_match_metric(params["metric"], schema_desc)
    if "metric_high" in params and params["metric_high"]:
        params["metric_high"] = _fuzzy_match_metric(params["metric_high"], schema_desc)
    if "metric_low" in params and params["metric_low"]:
        params["metric_low"] = _fuzzy_match_metric(params["metric_low"], schema_desc)

    return {"intent": intent, "intent_params": params}


def node_execute_tool(state: GraphState, data_tools: DataTools) -> dict:
    """Ejecuta la herramienta según intent. Captura excepciones."""
    intent = state["intent"]
    params = state.get("intent_params", {})

    method_name = TOOL_REGISTRY.get(intent)
    if not method_name:
        return {"error": f"Intent desconocido: {intent}"}

    method = getattr(data_tools, method_name, None)
    if not method:
        return {"error": f"Herramienta no encontrada: {method_name}"}

    try:
        clean_params = {k: v for k, v in params.items() if v is not None}
        result = method(**clean_params)

        if result.get("empty"):
            result["message"] = "No se encontraron datos con los filtros aplicados."

        return {"tool_result": result, "error": None}
    except TypeError as e:
        return {"error": f"Parámetros inválidos para {method_name}: {e}"}
    except Exception as e:
        return {"error": f"Error ejecutando {method_name}: {e}"}


def node_generate_response(state: GraphState, claude_client, schema_desc: str) -> dict:
    """Genera respuesta en lenguaje natural con Claude."""
    history_text = ""
    for item in state.get("conversation_history", [])[-3:]:
        history_text += f"- Q: {item.get('q','')}\n  A: {item.get('a','')[:100]}...\n"

    prompt = GENERATE_RESPONSE_PROMPT.format(
        schema_desc=schema_desc,
        question=state["question"],
        history=history_text or "(sin historial)",
        tool_result=json.dumps(state.get("tool_result", {}), ensure_ascii=False, default=str),
    )
    response = claude_client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=800,
        messages=[{"role": "user", "content": prompt}],
    )
    text = response.content[0].text.strip()

    followups = []
    if "### Sugerencias" in text:
        suggestions_section = text.split("### Sugerencias")[-1]
        for line in suggestions_section.strip().split("\n"):
            line = line.strip().lstrip("-•*").strip()
            if line and len(line) > 10:
                followups.append(line)

    chart_data = _extract_chart_data(state)

    return {
        "final_answer": text,
        "suggested_followups": followups[:3],
        "chart_data": chart_data,
    }


def node_handle_error(state: GraphState) -> dict:
    """Construye respuesta amigable ante errores."""
    error = state.get("error", "Error desconocido")
    answer = (
        f"No pude procesar tu consulta. **Detalle:** {error}\n\n"
        "### Sugerencias\n"
        "- Intenta reformular tu pregunta con más detalle\n"
        "- Verifica que el nombre de la métrica sea correcto\n"
        "- Prueba con una pregunta más específica"
    )
    return {
        "final_answer": answer,
        "suggested_followups": [
            "¿Cuáles son las métricas disponibles?",
            "Muestra las 5 zonas con mayor Lead Penetration",
        ],
        "error": None,
    }


# ── GRAPH BUILDER ──────────────────────────────────────────────────


def build_graph(claude_client, data_tools: DataTools, schema_desc: str):
    """Construye y compila el StateGraph. Retorna CompiledGraph."""
    graph = StateGraph(GraphState)

    graph.add_node("classify", partial(node_classify_intent,
                                       claude_client=claude_client,
                                       schema_desc=schema_desc))
    graph.add_node("execute", partial(node_execute_tool, data_tools=data_tools))
    graph.add_node("generate", partial(node_generate_response,
                                       claude_client=claude_client,
                                       schema_desc=schema_desc))
    graph.add_node("handle_error", node_handle_error)

    graph.set_entry_point("classify")
    graph.add_edge("classify", "execute")
    graph.add_conditional_edges(
        "execute",
        lambda s: "handle_error" if s.get("error") else "generate",
        {"handle_error": "handle_error", "generate": "generate"},
    )
    graph.add_edge("generate", END)
    graph.add_edge("handle_error", END)

    return graph.compile()


# ── HELPERS ────────────────────────────────────────────────────────


def _fuzzy_match_metric(user_metric: str, schema_desc: str) -> str:
    """Fuzzy-match de métrica del usuario contra métricas en el schema."""
    known = []
    for line in schema_desc.split("\n"):
        if "incluyendo:" in line.lower():
            parts = line.split("incluyendo:")[-1]
            known = [m.strip().rstrip(",. ") for m in parts.split(",") if m.strip()]
            break

    if not known:
        return user_metric

    matches = difflib.get_close_matches(user_metric, known, n=1, cutoff=0.4)
    return matches[0] if matches else user_metric


def _extract_chart_data(state: GraphState) -> Optional[dict]:
    """Extrae datos para visualización si el tool_result tiene estructura adecuada."""
    result = state.get("tool_result", {})

    if "values" in result and "trend_direction" in result:
        return {"type": "trend", "data": result["values"],
                "direction": result["trend_direction"]}

    if "groups" in result:
        return {"type": "comparison", "data": result["groups"],
                "metric": result.get("metric", "")}

    return None
