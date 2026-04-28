"""
FILE: pandasai_engine.py
PURPOSE: Motor conversacional que usa PandasAI + Claude para responder preguntas
         en lenguaje natural generando y ejecutando código Python sobre los DataFrames.
ROLE IN PROJECT: Uno de los dos engines intercambiables del bot. La UI de Streamlit
                 lo instancia vía load_engine("pandasai"). Comparte interfaz con
                 langgraph_engine.py (mismo contrato de ask() y get_suggestions()).
KEY CLASSES/FUNCTIONS: PandasAIEngine, PandasAIEngine.ask() → EngineResponse dict
DEPENDENCIES: data_loader.py (DataLoader), pandasai_llm_wrapper.py (ClaudeWrapper)
AI MAINTENANCE NOTES: El contrato de ask() es FIJO: siempre retorna dict con keys
                      {success, answer, data, chart_path, error, engine}.
                      NO cambiar estas keys sin actualizar también langgraph_engine.py
                      y la UI en pages/1_Case_1_Intelligent_Analysis.py.
                      Las suggestions hardcodeadas en get_suggestions() deben ser
                      iguales en ambos engines para consistencia de UI.
"""

import os
import threading

import pandas as pd

from .data_loader import DataLoader
from .pandasai_llm_wrapper import ClaudeWrapper

try:
    from pandasai import SmartDatalake
except ImportError:
    try:
        from pandasai import Agent as SmartDatalake
    except ImportError:
        raise ImportError(
            "No se pudo importar SmartDatalake ni Agent de pandasai. "
            "Instala: pip install 'pandasai>=1.5'"
        )


# ── CONSTANTS ──────────────────────────────────────────────────────────

QUERY_TIMEOUT_SECONDS = 45
MAX_HISTORY_ITEMS = 5
ENGINE_NAME = "pandasai"

BUSINESS_CONTEXT_TEMPLATE = """
Contexto del negocio Rappi:
{schema_description}

Diccionario de métricas:
- Lead Penetration: tiendas habilitadas / total leads + habilitadas + salidas
- Perfect Orders: órdenes sin cancelaciones ni demora / total órdenes
- Gross Profit UE: margen bruto / total órdenes
- Pro Adoption: usuarios Pro / total usuarios
- MLTV Top Verticals Adoption: usuarios con órdenes en múltiples verticales
- Turbo Adoption: usuarios Turbo / usuarios con Turbo disponible
- Non-Pro PTC > OP: conversión no-Pro "Proceed to Checkout" → "Order Placed"

Semanas: L8W = hace 8 semanas (antiguo), L0W = semana actual (reciente).
WEEK_TREND positivo = mejora. WEEK_AVG = promedio de las 9 semanas.

CRÍTICO PARA EL CÓDIGO: Al generar pandas, NO uses tuplas en los índices o slices (ej: df.loc[:, ('A', 'B')]). Usa listas simples df[['A', 'B']] o .xs(), ya que hay un bug en el parser AST que falla con tuplas.

Pregunta: {user_question}
"""

SUGGESTED_QUESTIONS = [
    "¿Cuáles son las 5 zonas con mayor Lead Penetration esta semana?",
    "Compara el Perfect Order entre zonas Wealthy y Non Wealthy",
    "¿Qué zonas tienen alto Lead Penetration pero bajo Perfect Order?",
    "Muestra la evolución de Gross Profit UE en las últimas 8 semanas por país",
    "¿Cuál es el promedio de Pro Adoption por país?",
    "¿Qué zonas muestran deterioro en Perfect Orders las últimas 3 semanas?",
]


# ── MAIN CLASS ──────────────────────────────────────────────────────────


class PandasAIEngine:
    """Motor conversacional basado en PandasAI + Claude.
    Genera y ejecuta código Python sobre los DataFrames para responder preguntas.
    """

    def __init__(self, data_loader: DataLoader):
        """Inicializa el engine con DataLoader. Requiere ANTHROPIC_API_KEY en env."""
        api_key = os.environ.get("ANTHROPIC_API_KEY")
        if not api_key:
            raise EnvironmentError(
                "ANTHROPIC_API_KEY no encontrada. Configúrala en .env o Cloud Run."
            )

        llm = ClaudeWrapper(api_key=api_key)
        self.data_loader = data_loader
        self.datalake = SmartDatalake(
            [data_loader.get_metrics_df(), data_loader.get_orders_df()],
            config={"llm": llm, "verbose": False, "enforce_privacy": True},
        )

    def ask(self, question: str) -> dict:
        """Responde una pregunta en lenguaje natural. Timeout: 45s.
        Retorna dict{success, answer, data, chart_path, error, engine}.
        En caso de error retorna success=False con mensaje amigable en 'error'.
        """
        try:
            enriched_question = BUSINESS_CONTEXT_TEMPLATE.format(
                schema_description=self.data_loader.get_schema_description(),
                user_question=question,
            )

            response = self._run_with_timeout(
                lambda: self.datalake.chat(enriched_question),
                QUERY_TIMEOUT_SECONDS,
            )

            if response is None or (isinstance(response, str) and not response.strip()):
                return self._error_response(
                    "No pude encontrar datos relevantes. Intenta reformular tu pregunta."
                )

            return self._build_success_response(response)

        except TimeoutError:
            return self._error_response(
                f"La consulta excedió el tiempo límite de {QUERY_TIMEOUT_SECONDS}s. "
                "Intenta una pregunta más específica."
            )
        except Exception as exc:
            if "RateLimitError" in type(exc).__name__:
                return self._error_response(
                    "Límite de API alcanzado. Espera unos segundos e intenta de nuevo."
                )
            return self._error_response(f"Error al procesar la consulta: {exc}")

    def get_suggestions(self) -> list:
        """Retorna las 6 preguntas sugeridas. Igual en ambos engines."""
        return SUGGESTED_QUESTIONS

    # ── HELPERS ────────────────────────────────────────────────────────

    def _build_success_response(self, response) -> dict:
        """Construye dict de respuesta exitosa, detectando DataFrames y charts."""
        answer = str(response)
        data = None
        chart_path = None

        if isinstance(response, pd.DataFrame):
            data = response
            answer = response.to_string()

        if isinstance(response, str):
            candidate = response.strip()
            if candidate.endswith((".png", ".jpg", ".svg")) and os.path.exists(candidate):
                chart_path = candidate
                answer = "Gráfico generado exitosamente."

        return {
            "success": True,
            "answer": answer,
            "data": data,
            "chart_path": chart_path,
            "error": None,
            "engine": ENGINE_NAME,
        }

    def _error_response(self, message: str) -> dict:
        """Construye dict de respuesta con error."""
        return {
            "success": False,
            "answer": None,
            "data": None,
            "chart_path": None,
            "error": message,
            "engine": ENGINE_NAME,
        }

    @staticmethod
    def _run_with_timeout(func, timeout_seconds: int):
        """Ejecuta func en thread separado con timeout. Lanza TimeoutError si excede."""
        result = {"value": None, "error": None}

        def target():
            try:
                result["value"] = func()
            except Exception as e:
                result["error"] = e

        thread = threading.Thread(target=target, daemon=True)
        thread.start()
        thread.join(timeout=timeout_seconds)

        if thread.is_alive():
            raise TimeoutError(f"Timeout after {timeout_seconds}s")

        if result["error"]:
            raise result["error"]

        return result["value"]
