"""
FILE: data_loader.py
PURPOSE: Fachada pública de la capa de datos. Orquesta ExcelReader y DataCleaner,
         expone la API que consumen los engines (PandasAI y LangGraph).
ROLE IN PROJECT: Punto de entrada único para todos los consumidores de datos.
                 Los engines SOLO interactúan con DataLoader, nunca con
                 ExcelReader o DataCleaner directamente.
KEY CLASSES/FUNCTIONS: DataLoader, DataLoader.filter(),
                       DataLoader.get_schema_description(),
                       DataLoader.get_summary_stats()
DEPENDENCIES: excel_reader.py, data_cleaner.py
AI MAINTENANCE NOTES: Si necesitas añadir una nueva fuente de datos (ej: API),
                      hazlo aquí sin tocar los engines. La firma de get_schema_description()
                      es contrato público: los prompts de LLM dependen de su output.
"""

import os
from typing import Optional

import pandas as pd

from .excel_reader import ExcelReader, find_excel_path
from .data_cleaner import DataCleaner, WEEK_COLUMNS


# ── MAIN CLASS ─────────────────────────────────────────────


class DataLoader:
    """Fachada que orquesta lectura y limpieza del Excel de operaciones."""

    def __init__(self, excel_path: str):
        """Lee y limpia el Excel. Guarda metrics_df y orders_df como atributos."""
        reader = ExcelReader(excel_path)
        raw = reader.read_raw()

        cleaner = DataCleaner()
        self.metrics_df = cleaner.clean_metrics(raw["metrics"])
        self.orders_df = cleaner.clean_orders(raw["orders"])

    def get_metrics_df(self) -> pd.DataFrame:
        """Retorna copia del DataFrame de métricas limpio."""
        return self.metrics_df.copy()

    def get_orders_df(self) -> pd.DataFrame:
        """Retorna copia del DataFrame de órdenes limpio."""
        return self.orders_df.copy()

    def get_combined_df(self) -> pd.DataFrame:
        """Concatena metrics + orders en un solo DataFrame."""
        return pd.concat([self.metrics_df, self.orders_df], ignore_index=True)

    # ── FILTERING ──────────────────────────────────────────

    def filter(
        self,
        country: Optional[str] = None,
        city: Optional[str] = None,
        zone: Optional[str] = None,
        metric: Optional[str] = None,
        zone_type: Optional[str] = None,
        prioritization: Optional[str] = None,
    ) -> pd.DataFrame:
        """Filtra metrics_df. Todos los parámetros opcionales, case-insensitive.
        Retorna copia del subset resultante.
        """
        df = self.metrics_df.copy()
        filters = {
            "COUNTRY": country,
            "CITY": city,
            "ZONE": zone,
            "METRIC": metric,
            "ZONE_TYPE": zone_type,
            "ZONE_PRIORITIZATION": prioritization,
        }
        for col, value in filters.items():
            if value is not None and col in df.columns:
                df = df[df[col].str.lower() == value.strip().lower()]
        return df

    # ── SUMMARY ────────────────────────────────────────────

    def get_summary_stats(self) -> dict:
        """Retorna resumen del dataset: listas de valores únicos y conteos."""
        df = self.metrics_df
        return {
            "countries": sorted(df["COUNTRY"].dropna().unique().tolist()),
            "cities": sorted(df["CITY"].dropna().unique().tolist()),
            "zones": sorted(df["ZONE"].dropna().unique().tolist()),
            "metrics": sorted(df["METRIC"].dropna().unique().tolist()),
            "zone_types": sorted(df["ZONE_TYPE"].dropna().unique().tolist()),
            "zone_prioritizations": sorted(df["ZONE_PRIORITIZATION"].dropna().unique().tolist()),
            "total_rows_metrics": len(self.metrics_df),
            "total_rows_orders": len(self.orders_df),
            "weeks_available": WEEK_COLUMNS,
            "date_range_label": f"{WEEK_COLUMNS[0]} (más antigua) → {WEEK_COLUMNS[-1]} (más reciente)",
        }

    def get_schema_description(self) -> str:
        """Descripción en lenguaje natural del dataset para incluir en prompts LLM.
        ~150–200 palabras. Contrato público: los prompts dependen de este output.
        """
        stats = self.get_summary_stats()
        countries = ", ".join(stats["countries"])
        n_metrics = len(stats["metrics"])
        sample_metrics = ", ".join(stats["metrics"][:5])
        zone_types = ", ".join(stats["zone_types"])
        priorities = ", ".join(stats["zone_prioritizations"])

        return (
            f"Este dataset contiene métricas operacionales de Rappi para {len(stats['countries'])} "
            f"países ({countries}), {len(stats['cities'])} ciudades y {len(stats['zones'])} zonas.\n\n"
            f"Hay {n_metrics} métricas distintas, incluyendo: {sample_metrics}, entre otras.\n\n"
            f"Cada fila tiene valores para 9 semanas consecutivas ({WEEK_COLUMNS[0]} a {WEEK_COLUMNS[-1]}), "
            f"donde L0W es la semana más reciente y L8W la más antigua.\n\n"
            f"Las zonas se clasifican por tipo ({zone_types}) y por priorización ({priorities}).\n\n"
            f"Además, hay un dataset de volumen de órdenes con {stats['total_rows_orders']} filas "
            f"que comparte la misma estructura de semanas.\n\n"
            f"Columnas derivadas: WEEK_TREND = L0W − L8W (cambio neto en el período), "
            f"WEEK_AVG = promedio de las 9 semanas. Un WEEK_TREND positivo indica mejora, "
            f"negativo indica deterioro.\n\n"
            f"Total: {stats['total_rows_metrics']} filas de métricas + "
            f"{stats['total_rows_orders']} filas de órdenes."
        )


# ── SMOKE TEST ─────────────────────────────────────────────

if __name__ == "__main__":
    data_dir = os.path.join(os.path.dirname(__file__), "..", "data")
    path = find_excel_path(data_dir)
    print(f"Excel: {path}\n")

    loader = DataLoader(path)

    stats = loader.get_summary_stats()
    print("── Summary Stats ──")
    for key, val in stats.items():
        if isinstance(val, list) and len(val) > 8:
            print(f"  {key}: [{len(val)} items] {val[:5]}...")
        else:
            print(f"  {key}: {val}")

    print("\n── Combined DataFrame (primeras 3 filas) ──")
    combined = loader.get_combined_df()
    print(combined.head(3).to_string())

    print("\n── Schema Description ──")
    print(loader.get_schema_description())
