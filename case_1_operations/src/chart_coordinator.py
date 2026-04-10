"""
FILE: chart_coordinator.py
PURPOSE: Coordina ChartBuilder y ExportManager con la respuesta del engine.
         Es el único punto de contacto entre los engines y las capas de
         visualización/exportación. La UI solo llama a este módulo.
ROLE IN PROJECT: Orquestador de las funcionalidades bonus. Recibe el dict
                 de respuesta del engine, lo enriquece con figura Plotly
                 y retorna todo listo para que la UI renderice y ofrezca descargas.
KEY CLASSES/FUNCTIONS: ChartCoordinator, ChartCoordinator.enrich_response() → dict
DEPENDENCIES: chart_builder.py (ChartBuilder), export_manager.py (ExportManager)
AI MAINTENANCE NOTES: enrich_response() es la ÚNICA función que la UI debe llamar.
                      Nunca instanciar ChartBuilder o ExportManager directamente
                      desde la UI. Si un engine ya provee chart_data (LangGraph),
                      ChartCoordinator lo usa en lugar de generar uno nuevo.
                      La figura Plotly NO se serializa en session_state (no es
                      serializable); en su lugar se almacena chart_data (dict)
                      y se reconstruye con build_from_chart_data() cuando se necesita.
"""

from typing import Optional

import pandas as pd
import plotly.graph_objects as go

from .chart_builder import ChartBuilder
from .export_manager import ExportManager

# ── CONSTANTS ───────────────────────────────────────────────────────────

MIN_ROWS_FOR_CHART = 2


# ── MAIN CLASS ───────────────────────────────────────────────────────────


class ChartCoordinator:
    """Orquesta ChartBuilder y ExportManager sobre respuestas del engine."""

    def __init__(self):
        self._builder = ChartBuilder()

    def enrich_response(self, engine_response: dict,
                        original_question: str) -> dict:
        """Toma el dict del engine y añade figura Plotly + datos de exportación."""
        if not engine_response.get("success", False):
            engine_response.setdefault("plotly_fig", None)
            engine_response.setdefault("chart_data", engine_response.get("chart_data"))
            engine_response.setdefault("export_csv", b"")
            return engine_response

        df = engine_response.get("data")
        if isinstance(df, pd.DataFrame):
            df = df.copy()

        fig = None
        chart_data = engine_response.get("chart_data")

        # Path 1: df disponible con suficientes filas → detectar y construir
        if isinstance(df, pd.DataFrame) and len(df) >= MIN_ROWS_FOR_CHART:
            intent = engine_response.get("intent")
            chart_type = self._builder.detect_chart_type(
                original_question, intent, df
            )
            if chart_type:
                fig = self._builder.build(chart_type, df, question=original_question)
                if fig and not chart_data:
                    chart_data = {
                        "type": chart_type,
                        "columns": df.columns.tolist(),
                        "values": df.values.tolist(),
                    }

        # Path 2: chart_data ya existe (LangGraph) → construir figura
        if fig is None and chart_data:
            fig = self.build_from_chart_data(chart_data)

        engine_response["plotly_fig"] = fig
        engine_response["chart_data"] = chart_data
        engine_response["export_csv"] = ExportManager.to_csv(df) if isinstance(df, pd.DataFrame) else b""

        return engine_response

    def build_from_chart_data(self, chart_data: dict) -> Optional[go.Figure]:
        """Reconstruye figura Plotly desde el dict serializable chart_data."""
        if not chart_data or not isinstance(chart_data, dict):
            return None

        chart_type = chart_data.get("type")
        columns = chart_data.get("columns")
        values = chart_data.get("values")

        if not chart_type or not columns or not values:
            return None

        try:
            df = pd.DataFrame(values, columns=columns)
            return self._builder.build(chart_type, df)
        except Exception:
            return None

    def generate_pdf_bytes(self, engine_response: dict,
                           question: str) -> bytes:
        """Genera PDF bajo demanda. Llamado desde la UI al hacer click en descargar."""
        fig = engine_response.get("plotly_fig")
        if fig is None and engine_response.get("chart_data"):
            fig = self.build_from_chart_data(engine_response["chart_data"])

        df = engine_response.get("data")
        # Message dicts use "content"; engine dicts use "answer"
        answer = engine_response.get("answer", "") or engine_response.get("content", "")
        engine = engine_response.get("engine", "")

        return ExportManager.to_pdf(
            answer=answer, df=df, fig=fig, question=question, engine=engine
        )
