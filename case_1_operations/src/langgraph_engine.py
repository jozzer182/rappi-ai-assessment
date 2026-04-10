"""
FILE: langgraph_engine.py
PURPOSE: Fachada pública del LangGraph Engine. Instancia y ejecuta el grafo,
         gestiona la memoria conversacional, expone la misma interfaz que
         PandasAIEngine para ser intercambiable en la UI.
ROLE IN PROJECT: Segundo engine del bot conversacional. La UI lo instancia cuando
                 el usuario selecciona "LangGraph Engine" en el sidebar.
KEY CLASSES/FUNCTIONS: LangGraphEngine, LangGraphEngine.ask() → dict,
                       LangGraphEngine.clear_memory()
DEPENDENCIES: langgraph_graph.py (build_graph), langgraph_tools.py (DataTools),
              data_loader.py (DataLoader)
AI MAINTENANCE NOTES: El contrato de ask() es IDÉNTICO al de PandasAIEngine.ask().
                      Retorna dict{success, answer, data:None, chart_path:None,
                      chart_data, error, engine:"langgraph",
                      suggested_followups, intent}.
                      data y chart_path siempre son None en este engine
                      (las visualizaciones se generan desde chart_data en la UI).
                      SUGGESTED_QUESTIONS se importa desde pandasai_engine.py.
"""

import os

import anthropic

from .data_loader import DataLoader
from .langgraph_tools import DataTools
from .langgraph_graph import build_graph
from .pandasai_engine import SUGGESTED_QUESTIONS


# ── CONSTANTS ──────────────────────────────────────────────────────

MEMORY_SIZE = 8
ENGINE_NAME = "langgraph"


# ── MAIN CLASS ─────────────────────────────────────────────────────


class LangGraphEngine:
    """Motor conversacional basado en LangGraph + Claude.
    Usa herramientas deterministas y Claude para razonar sobre resultados.
    """

    def __init__(self, data_loader: DataLoader, memory_size: int = MEMORY_SIZE):
        """Inicializa el engine. Requiere ANTHROPIC_API_KEY en env."""
        api_key = os.environ.get("ANTHROPIC_API_KEY")
        if not api_key:
            raise EnvironmentError(
                "ANTHROPIC_API_KEY no encontrada. Configúrala en .env o Cloud Run."
            )

        self.claude_client = anthropic.Anthropic(api_key=api_key)
        self.data_loader = data_loader
        self.memory_size = memory_size
        self.conversation_history: list[dict] = []

        data_tools = DataTools(data_loader)
        schema_desc = data_loader.get_schema_description()
        self.graph = build_graph(self.claude_client, data_tools, schema_desc)

    def ask(self, question: str) -> dict:
        """Responde una pregunta en lenguaje natural ejecutando el grafo.
        Retorna dict{success, answer, data, chart_path, chart_data, error,
                     engine, suggested_followups, intent}.
        """
        try:
            initial_state = {
                "question": question,
                "intent": "",
                "intent_params": {},
                "tool_result": {},
                "final_answer": "",
                "error": None,
                "chart_data": None,
                "suggested_followups": [],
                "conversation_history": self.conversation_history[-3:],
            }

            result = self.graph.invoke(
                initial_state, {"recursion_limit": 10}
            )

            answer = result.get("final_answer", "")
            self.conversation_history.append({"q": question, "a": answer[:200]})
            if len(self.conversation_history) > self.memory_size:
                self.conversation_history = self.conversation_history[-self.memory_size:]

            return {
                "success": True,
                "answer": answer,
                "data": None,
                "chart_path": None,
                "chart_data": result.get("chart_data"),
                "error": None,
                "engine": ENGINE_NAME,
                "suggested_followups": result.get("suggested_followups", []),
                "intent": result.get("intent", ""),
            }

        except anthropic.RateLimitError:
            return self._error_response(
                "Límite de API alcanzado. Espera un momento e intenta de nuevo."
            )
        except Exception as exc:
            return self._error_response(f"Error al procesar la consulta: {exc}")

    def get_suggestions(self) -> list:
        """Retorna las preguntas sugeridas. Compartidas con PandasAIEngine."""
        return SUGGESTED_QUESTIONS

    def clear_memory(self) -> None:
        """Vacía el historial conversacional."""
        self.conversation_history = []

    # ── HELPERS ────────────────────────────────────────────

    def _error_response(self, message: str) -> dict:
        """Construye dict de respuesta con error."""
        return {
            "success": False,
            "answer": None,
            "data": None,
            "chart_path": None,
            "chart_data": None,
            "error": message,
            "engine": ENGINE_NAME,
            "suggested_followups": [],
            "intent": "",
        }
