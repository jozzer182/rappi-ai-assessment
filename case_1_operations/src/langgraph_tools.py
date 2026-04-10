"""
FILE: langgraph_tools.py
PURPOSE: Herramientas de análisis de datos que el LangGraph Engine puede invocar.
         Cada función es determinista: dado el mismo input, mismo output.
ROLE IN PROJECT: Capa de ejecución del LangGraph Engine. El nodo execute_tool
                 del grafo llama a estas funciones. No llaman a LLMs.
KEY CLASSES/FUNCTIONS: DataTools (agrupa todas las herramientas como métodos),
                       TOOL_REGISTRY (dict que mapea intent → método)
DEPENDENCIES: data_loader.py (DataLoader como fuente de datos)
AI MAINTENANCE NOTES: Si necesitas una nueva capacidad de análisis, añade un método
                      a DataTools y regístralo en TOOL_REGISTRY. El grafo en
                      langgraph_graph.py NO necesita cambios si el nuevo tool
                      sigue el mismo contrato de retorno dict.
"""

from typing import List, Optional

import numpy as np

from .data_loader import DataLoader


# ── CONSTANTS ────────────────────────────────────────────────────────

WEEK_COLUMNS = ["L8W", "L7W", "L6W", "L5W", "L4W", "L3W", "L2W", "L1W", "L0W"]
DETERIORATION_THRESHOLD_WEEKS = 3
MULTIVARIABLE_THRESHOLD_PERCENTILE = 0.70


# ── MAIN CLASS ───────────────────────────────────────────────────────


class DataTools:
    """Herramientas deterministas de análisis sobre los DataFrames de Rappi."""

    def __init__(self, data_loader: DataLoader):
        self.data_loader = data_loader

    # ── FILTER ───────────────────────────────────────────

    def filter_zones(
        self,
        country: Optional[str] = None,
        city: Optional[str] = None,
        zone: Optional[str] = None,
        metric: Optional[str] = None,
        zone_type: Optional[str] = None,
        prioritization: Optional[str] = None,
        top_n: Optional[int] = None,
        sort_by: str = "L0W",
        ascending: bool = False,
    ) -> dict:
        """Filtra zonas y opcionalmente retorna top N.
        Retorna {"rows": list[dict], "count": int, "columns": list[str]}.
        Si 0 filas: {"rows":[], "count":0, "empty":True}.
        """
        df = self.data_loader.filter(
            country=country, city=city, zone=zone,
            metric=metric, zone_type=zone_type, prioritization=prioritization,
        )
        if df.empty:
            return {"rows": [], "count": 0, "empty": True}

        if sort_by in df.columns:
            df = df.sort_values(sort_by, ascending=ascending, na_position="last")

        if top_n is not None and top_n > 0:
            df = df.head(top_n)

        return {
            "rows": df.to_dict(orient="records"),
            "count": len(df),
            "columns": list(df.columns),
        }

    # ── COMPARE ──────────────────────────────────────────

    def compare_groups(
        self,
        metric: str,
        group_by: str = "ZONE_TYPE",
        weeks: Optional[List[str]] = None,
    ) -> dict:
        """Compara media por grupo para semanas dadas.
        Retorna {"groups": dict[str, float], "metric": str, "weeks": list}.
        """
        if weeks is None:
            weeks = ["L0W"]

        df = self.data_loader.filter(metric=metric)
        if df.empty:
            return {"error": "metric_not_found", "metric": metric}

        if group_by not in df.columns:
            return {"error": f"column_not_found: {group_by}", "metric": metric}

        valid_weeks = [w for w in weeks if w in df.columns]
        if not valid_weeks:
            return {"error": "no_valid_weeks", "metric": metric}

        grouped = df.groupby(group_by)[valid_weeks].mean()
        groups = {}
        for name, row in grouped.iterrows():
            groups[str(name)] = round(float(row.mean()), 6)

        return {"groups": groups, "metric": metric, "weeks": valid_weeks}

    # ── TREND ────────────────────────────────────────────

    def analyze_trend(
        self,
        zone: Optional[str] = None,
        country: Optional[str] = None,
        metric: Optional[str] = None,
    ) -> dict:
        """Analiza tendencia L8W→L0W con regresión lineal.
        Retorna {"trend_direction": "up"|"down"|"flat", "slope": float,
                 "values": dict[semana→valor], "zones_included": int}.
        """
        df = self.data_loader.filter(zone=zone, country=country, metric=metric)
        if df.empty:
            return {"rows": [], "count": 0, "empty": True}

        present_weeks = [w for w in WEEK_COLUMNS if w in df.columns]
        means = {w: float(df[w].mean()) for w in present_weeks}

        y = np.array([means[w] for w in present_weeks])
        x = np.arange(len(y))
        slope = float(np.polyfit(x, y, 1)[0]) if len(y) >= 2 else 0.0

        if abs(slope) < 0.001:
            direction = "flat"
        elif slope > 0:
            direction = "up"
        else:
            direction = "down"

        return {
            "trend_direction": direction,
            "slope": round(slope, 6),
            "values": {w: round(means[w], 6) for w in present_weeks},
            "zones_included": len(df),
        }

    # ── AGGREGATE ────────────────────────────────────────

    def aggregate_metric(
        self,
        metric: str,
        agg_func: str = "mean",
        group_by: str = "COUNTRY",
    ) -> dict:
        """Agrega métrica por grupo. Soporta: mean, sum, max, min, count.
        Retorna {"rows": list[dict], "agg_func": str, "metric": str}.
        """
        df = self.data_loader.filter(metric=metric)
        if df.empty:
            return {"error": "metric_not_found", "metric": metric}

        if group_by not in df.columns:
            return {"error": f"column_not_found: {group_by}", "metric": metric}

        valid_funcs = {"mean", "sum", "max", "min", "count"}
        if agg_func not in valid_funcs:
            agg_func = "mean"

        week_cols = [w for w in WEEK_COLUMNS if w in df.columns]
        grouped = df.groupby(group_by)[week_cols].agg(agg_func)
        rows = [
            {group_by: str(idx), **{c: round(float(v), 6) for c, v in row.items()}}
            for idx, row in grouped.iterrows()
        ]

        return {"rows": rows, "agg_func": agg_func, "metric": metric}

    # ── MULTIVARIABLE ────────────────────────────────────

    def find_multivariable_zones(
        self,
        metric_high: str,
        metric_low: str,
        threshold: float = MULTIVARIABLE_THRESHOLD_PERCENTILE,
    ) -> dict:
        """Zonas donde metric_high >= percentil(threshold) Y metric_low <= percentil(1-threshold).
        Retorna {"zones": list[dict], "criteria": str, "count": int}.
        """
        df_high = self.data_loader.filter(metric=metric_high)
        df_low = self.data_loader.filter(metric=metric_low)

        if df_high.empty or df_low.empty:
            return {"zones": [], "criteria": "metric_not_found", "count": 0}

        if "L0W" not in df_high.columns or "L0W" not in df_low.columns:
            return {"zones": [], "criteria": "no_L0W_column", "count": 0}

        high_thresh = df_high["L0W"].quantile(threshold)
        low_thresh = df_low["L0W"].quantile(1 - threshold)

        high_zones = set(df_high[df_high["L0W"] >= high_thresh]["ZONE"].unique())
        low_zones = set(df_low[df_low["L0W"] <= low_thresh]["ZONE"].unique())
        overlap = high_zones & low_zones

        result_rows = []
        for z in sorted(overlap):
            h_val = df_high[df_high["ZONE"] == z]["L0W"].mean()
            l_val = df_low[df_low["ZONE"] == z]["L0W"].mean()
            result_rows.append({"ZONE": z, metric_high: round(float(h_val), 6),
                                metric_low: round(float(l_val), 6)})

        criteria = (f"{metric_high} >= p{int(threshold*100)} ({high_thresh:.4f}) "
                    f"AND {metric_low} <= p{int((1-threshold)*100)} ({low_thresh:.4f})")

        return {"zones": result_rows, "criteria": criteria, "count": len(result_rows)}


# ── REGISTRY ─────────────────────────────────────────────────────────

TOOL_REGISTRY = {
    "filter": "filter_zones",
    "compare": "compare_groups",
    "trend": "analyze_trend",
    "aggregate": "aggregate_metric",
    "multivariable": "find_multivariable_zones",
}
