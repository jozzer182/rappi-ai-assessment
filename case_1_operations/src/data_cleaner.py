"""
FILE: data_cleaner.py
PURPOSE: Limpia y enriquece los DataFrames crudos del Excel. Normaliza columnas,
         convierte tipos, y añade columnas derivadas (WEEK_TREND, WEEK_AVG).
ROLE IN PROJECT: Segunda capa del pipeline. Recibe crudos de ExcelReader,
                 entrega DataFrames listos para análisis y LLMs.
KEY CLASSES/FUNCTIONS: DataCleaner, DataCleaner.clean_metrics(),
                       DataCleaner.clean_orders(), WEEK_COLUMNS (constante)
DEPENDENCIES: excel_reader.py (usa sus DataFrames como input).
AI MAINTENANCE NOTES: WEEK_COLUMNS define el orden canónico de semanas.
                      Si el Excel agrega más semanas, actualizar solo esta constante.
                      Toda normalización de strings pasa por _normalize_str_column().
"""

import re
from typing import Dict, List

import pandas as pd
import numpy as np


# ── CONSTANTS ──────────────────────────────────────────────

WEEK_COLUMNS = ["L8W", "L7W", "L6W", "L5W", "L4W", "L3W", "L2W", "L1W", "L0W"]

CATEGORICAL_COLUMNS_METRICS = ["COUNTRY", "CITY", "ZONE", "ZONE_TYPE", "ZONE_PRIORITIZATION"]
CATEGORICAL_COLUMNS_ORDERS = ["COUNTRY", "CITY", "ZONE"]


# ── MAIN CLASS ─────────────────────────────────────────────


class DataCleaner:
    """Limpia DataFrames crudos y añade columnas derivadas."""

    def clean_metrics(self, raw_df: pd.DataFrame) -> pd.DataFrame:
        """Limpia hoja de métricas: normaliza columnas, convierte semanas a float,
        normaliza categorías, añade WEEK_TREND y WEEK_AVG.
        Dropea filas sin METRIC.
        """
        df = raw_df.copy()
        df.columns = self._normalize_column_names(df.columns)

        week_mapping = self._parse_week_columns(list(df.columns))
        df = df.rename(columns=week_mapping)

        for col in WEEK_COLUMNS:
            if col in df.columns:
                df[col] = self._coerce_week_value(df[col])

        for col in CATEGORICAL_COLUMNS_METRICS:
            if col in df.columns:
                df[col] = self._normalize_str_column(df[col])

        if "COUNTRY" in df.columns:
            df["COUNTRY"] = df["COUNTRY"].astype(str).str.strip().str.upper()

        if "METRIC" in df.columns:
            df["METRIC"] = df["METRIC"].astype(str).str.strip()
            df = df[df["METRIC"].notna() & (df["METRIC"] != "") & (df["METRIC"] != "nan")]

        df = self._add_derived_columns(df)
        return df.reset_index(drop=True)

    def clean_orders(self, raw_df: pd.DataFrame) -> pd.DataFrame:
        """Limpia hoja de órdenes: misma normalización de columnas y semanas.
        Añade WEEK_TREND y WEEK_AVG.
        """
        df = raw_df.copy()
        df.columns = self._normalize_column_names(df.columns)

        week_mapping = self._parse_week_columns(list(df.columns))
        df = df.rename(columns=week_mapping)

        for col in WEEK_COLUMNS:
            if col in df.columns:
                df[col] = self._coerce_week_value(df[col])

        for col in CATEGORICAL_COLUMNS_ORDERS:
            if col in df.columns:
                df[col] = self._normalize_str_column(df[col])

        if "COUNTRY" in df.columns:
            df["COUNTRY"] = df["COUNTRY"].astype(str).str.strip().str.upper()

        if "METRIC" in df.columns:
            df["METRIC"] = df["METRIC"].astype(str).str.strip()

        df = self._add_derived_columns(df)
        return df.reset_index(drop=True)

    # ── HELPERS ────────────────────────────────────────────

    def _normalize_str_column(self, series: pd.Series) -> pd.Series:
        """Strip + Title Case para columnas de texto categórico.
        Maneja NaN sin error.
        """
        return series.astype(str).str.strip().str.title().replace("Nan", np.nan)

    def _normalize_column_names(self, columns: pd.Index) -> pd.Index:
        """Strip, upper, reemplaza espacios con '_'."""
        return pd.Index([
            col.strip().upper().replace(" ", "_") for col in columns
        ])

    def _parse_week_columns(self, columns: List[str]) -> Dict[str, str]:
        """Detecta columnas de semana con cualquier sufijo (_ROLL, _VALUE, etc.)
        y retorna mapping {nombre_actual → nombre_canónico}.
        Ejemplo: {"L8W_ROLL": "L8W", "L7W_VALUE": "L7W"}
        """
        mapping = {}
        for col in columns:
            match = re.match(r"^(L\dW)(?:_\w+)?$", col, re.IGNORECASE)
            if match:
                canonical = match.group(1).upper()
                if canonical in WEEK_COLUMNS and col != canonical:
                    mapping[col] = canonical
        return mapping

    def _coerce_week_value(self, series: pd.Series) -> pd.Series:
        """Convierte valores de semana a float.
        Maneja strings con '%' (ej: '45.2%' → 0.452).
        """
        def _parse(val):
            if pd.isna(val):
                return np.nan
            if isinstance(val, (int, float)):
                return float(val)
            val_str = str(val).strip()
            if val_str.endswith("%"):
                try:
                    return float(val_str.rstrip("%")) / 100.0
                except ValueError:
                    return np.nan
            try:
                return float(val_str)
            except ValueError:
                return np.nan

        return series.apply(_parse)

    def _add_derived_columns(self, df: pd.DataFrame) -> pd.DataFrame:
        """Añade WEEK_TREND (L0W - L8W) y WEEK_AVG (media de semanas)."""
        present_weeks = [c for c in WEEK_COLUMNS if c in df.columns]

        if "L0W" in df.columns and "L8W" in df.columns:
            df["WEEK_TREND"] = df["L0W"] - df["L8W"]
        else:
            df["WEEK_TREND"] = np.nan

        if present_weeks:
            df["WEEK_AVG"] = df[present_weeks].mean(axis=1, skipna=True)
        else:
            df["WEEK_AVG"] = np.nan

        return df
