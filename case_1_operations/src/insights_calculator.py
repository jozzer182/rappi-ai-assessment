"""
FILE: insights_calculator.py
PURPOSE: Calcula los insights automáticos a partir de los DataFrames limpios.
         Todo cálculo es determinista (sin LLM). Los resultados alimentan a
         insights_reporter.py que añade interpretación con Claude.
ROLE IN PROJECT: Primera mitad del sistema de insights automáticos.
                 Solo matemáticas/estadística, sin I/O externo.
KEY CLASSES/FUNCTIONS: InsightsCalculator,
                       InsightsCalculator.find_anomalies() → list[dict],
                       InsightsCalculator.find_concerning_trends() → dict,
                       InsightsCalculator.find_benchmarking() → dict,
                       InsightsCalculator.find_correlations() → list[dict]
DEPENDENCIES: data_loader.py (DataLoader). Externas: pandas, numpy.
AI MAINTENANCE NOTES: Los umbrales están como constantes al inicio del archivo.
                      Cambiar ANOMALY_THRESHOLD_PCT o TREND_WEEKS aquí afecta
                      todo el sistema de insights. Los métodos retornan siempre
                      listas de dicts con keys documentadas en cada docstring.
"""

import numpy as np
import pandas as pd
from scipy import stats as scipy_stats

from .data_loader import DataLoader


# ── CONSTANTS ───────────────────────────────────────────────────────

ANOMALY_THRESHOLD_PCT = 10.0
TREND_WEEKS = 3
BENCHMARKING_LOW_PERCENTILE = 25
BENCHMARKING_HIGH_PERCENTILE = 75
TOP_ANOMALIES_TO_RETURN = 10
WEEK_COLUMNS = ["L8W", "L7W", "L6W", "L5W", "L4W", "L3W", "L2W", "L1W", "L0W"]
TREND_WEEK_COLS = ["L2W", "L1W", "L0W"]


# ── MAIN CLASS ──────────────────────────────────────────────────────


class InsightsCalculator:
    """Calcula anomalías, tendencias, benchmarking y correlaciones."""

    def __init__(self, data_loader: DataLoader):
        self.df = data_loader.get_metrics_df()

    # ── ANOMALIES ───────────────────────────────────────────

    def find_anomalies(self) -> list:
        """Cambio % entre L1W y L0W por métrica+zona.
        Retorna top TOP_ANOMALIES_TO_RETURN donde |cambio%| > ANOMALY_THRESHOLD_PCT.
        Cada dict: {zone, metric, country, l1w, l0w, change_pct, direction}
        """
        df = self.df.copy()
        if "L1W" not in df.columns or "L0W" not in df.columns:
            return []

        mask = df["L1W"].notna() & df["L0W"].notna() & (df["L1W"] != 0)
        df = df[mask]

        df = df.assign(change_pct=((df["L0W"] - df["L1W"]) / df["L1W"].abs()) * 100)
        significant = df[df["change_pct"].abs() > ANOMALY_THRESHOLD_PCT]
        top = significant.reindex(significant["change_pct"].abs().sort_values(ascending=False).index)
        top = top.head(TOP_ANOMALIES_TO_RETURN)

        results = []
        for _, row in top.iterrows():
            results.append({
                "zone": row.get("ZONE", ""),
                "metric": row.get("METRIC", ""),
                "country": row.get("COUNTRY", ""),
                "l1w": float(row["L1W"]),
                "l0w": float(row["L0W"]),
                "change_pct": round(float(row["change_pct"]), 2),
                "direction": "up" if row["change_pct"] > 0 else "down",
            })
        return results

    # ── TRENDS ──────────────────────────────────────────────

    def find_concerning_trends(self) -> dict:
        """Verifica últimas 3 semanas (L2W, L1W, L0W) por métrica+zona.
        Retorna {"deteriorating": list[dict], "improving": list[dict]}
        Cada dict: {zone, metric, country, values, trend}
        """
        df = self.df.copy()
        missing = [c for c in TREND_WEEK_COLS if c not in df.columns]
        if missing:
            return {"deteriorating": [], "improving": []}

        mask = df[TREND_WEEK_COLS].notna().all(axis=1)
        df = df[mask]

        deteriorating, improving = [], []
        for _, row in df.iterrows():
            vals = [float(row[c]) for c in TREND_WEEK_COLS]
            if vals[0] > vals[1] > vals[2]:
                deteriorating.append(self._trend_dict(row, vals, "deteriorating"))
            elif vals[0] < vals[1] < vals[2]:
                improving.append(self._trend_dict(row, vals, "improving"))

        deteriorating.sort(key=lambda x: x["values"][0] - x["values"][2], reverse=True)
        improving.sort(key=lambda x: x["values"][2] - x["values"][0], reverse=True)

        return {
            "deteriorating": deteriorating[:TOP_ANOMALIES_TO_RETURN],
            "improving": improving[:TOP_ANOMALIES_TO_RETURN],
        }

    def _trend_dict(self, row: pd.Series, vals: list, trend: str) -> dict:
        return {
            "zone": row.get("ZONE", ""),
            "metric": row.get("METRIC", ""),
            "country": row.get("COUNTRY", ""),
            "values": vals,
            "trend": trend,
        }

    # ── BENCHMARKING ────────────────────────────────────────

    def find_benchmarking(self) -> dict:
        """Agrupa por (COUNTRY, ZONE_TYPE), calcula percentil de cada zona en L0W.
        Retorna {"underperformers": list, "outperformers": list} (top 5 cada uno).
        Cada dict: {zone, country, zone_type, metric, l0w_value, percentile_within_group}
        """
        df = self.df.copy()
        required = {"COUNTRY", "ZONE_TYPE", "ZONE", "METRIC", "L0W"}
        if not required.issubset(df.columns):
            return {"underperformers": [], "outperformers": []}

        df = df[df["L0W"].notna()]
        under, out = [], []

        for (country, ztype, metric), group in df.groupby(["COUNTRY", "ZONE_TYPE", "METRIC"]):
            if len(group) < 4:
                continue
            for _, row in group.iterrows():
                pctl = scipy_stats.percentileofscore(group["L0W"].values, row["L0W"], kind="rank")
                entry = {
                    "zone": row["ZONE"],
                    "country": country,
                    "zone_type": ztype,
                    "metric": metric,
                    "l0w_value": round(float(row["L0W"]), 4),
                    "percentile_within_group": round(pctl, 1),
                }
                if pctl <= BENCHMARKING_LOW_PERCENTILE:
                    under.append(entry)
                elif pctl >= BENCHMARKING_HIGH_PERCENTILE:
                    out.append(entry)

        under.sort(key=lambda x: x["percentile_within_group"])
        out.sort(key=lambda x: x["percentile_within_group"], reverse=True)

        return {"underperformers": under[:5], "outperformers": out[:5]}

    # ── CORRELATIONS ────────────────────────────────────────

    def find_correlations(self) -> list:
        """Correlación de Pearson sobre WEEK_AVG entre pares de métricas.
        Retorna 3 pares con mayor correlación positiva y 3 con mayor negativa.
        Cada dict: {metric_a, metric_b, correlation, interpretation}
        """
        df = self.df.copy()
        if "WEEK_AVG" not in df.columns or "METRIC" not in df.columns or "ZONE" not in df.columns:
            return []

        pivot = df.pivot_table(index="ZONE", columns="METRIC", values="WEEK_AVG", aggfunc="mean")
        pivot = pivot.dropna(axis=1, how="all")
        if pivot.shape[1] < 2:
            return []

        metrics = list(pivot.columns)
        pairs = []
        for i, m_a in enumerate(metrics):
            for m_b in metrics[i + 1:]:
                valid = pivot[[m_a, m_b]].dropna()
                if len(valid) < 5:
                    continue
                corr, _ = scipy_stats.pearsonr(valid[m_a], valid[m_b])
                if np.isnan(corr):
                    continue
                pairs.append({
                    "metric_a": m_a,
                    "metric_b": m_b,
                    "correlation": round(float(corr), 3),
                    "interpretation": self._interpret_corr(corr),
                })

        positive = sorted([p for p in pairs if p["correlation"] > 0],
                          key=lambda x: x["correlation"], reverse=True)[:3]
        negative = sorted([p for p in pairs if p["correlation"] < 0],
                          key=lambda x: x["correlation"])[:3]
        return positive + negative

    @staticmethod
    def _interpret_corr(corr: float) -> str:
        abs_c = abs(corr)
        strength = "strong" if abs_c > 0.7 else "moderate" if abs_c > 0.4 else "weak"
        direction = "positive" if corr > 0 else "negative"
        return f"{strength} {direction} correlation"
