"""
FILE: excel_reader.py
PURPOSE: Lee el archivo .xlsx del proyecto y retorna los DataFrames crudos de
         las hojas 'metrics' y 'orders' sin transformaciones.
ROLE IN PROJECT: Primera capa del pipeline de datos. Solo I/O, sin lógica de negocio.
KEY CLASSES/FUNCTIONS: find_excel_path(), ExcelReader, ExcelReader.read_raw()
DEPENDENCIES: Ninguna interna. Externas: pandas, openpyxl.
AI MAINTENANCE NOTES: Si el Excel cambia de estructura (nuevas hojas o columnas de
                      semanas), editar solo este archivo. read_raw() retorna siempre
                      un dict con keys 'metrics' y 'orders'.
"""

import os
import glob
from typing import Dict

import pandas as pd


# ── HELPERS ────────────────────────────────────────────────


def find_excel_path(base_dir: str) -> str:
    """Busca el primer .xlsx en base_dir (recursivo).
    Retorna ruta absoluta. Lanza FileNotFoundError si no hay ninguno.
    Ignora archivos temporales de Excel (~$...).
    """
    pattern = os.path.join(base_dir, "**", "*.xlsx")
    matches = [
        f for f in glob.glob(pattern, recursive=True)
        if not os.path.basename(f).startswith("~$")
    ]
    if not matches:
        raise FileNotFoundError(
            f"No se encontró ningún archivo .xlsx en '{base_dir}'. "
            "Verifica que el Excel esté en case_1_operations/data/."
        )
    return matches[0]


# ── MAIN CLASS ─────────────────────────────────────────────


class ExcelReader:
    """Lee el Excel de operaciones Rappi y retorna DataFrames crudos."""

    def __init__(self, excel_path: str):
        """Recibe ruta al .xlsx. Valida existencia al instanciar."""
        if not os.path.isfile(excel_path):
            raise FileNotFoundError(f"Archivo no encontrado: '{excel_path}'")
        self.excel_path = excel_path

    def read_raw(self) -> Dict[str, pd.DataFrame]:
        """Lee hojas 0 (metrics) y 1 (orders) por índice, sin transformar.
        Retorna {"metrics": df, "orders": df}.
        Elimina filas completamente vacías con dropna(how='all').
        """
        raw_metrics = pd.read_excel(
            self.excel_path, sheet_name=0, engine="openpyxl"
        ).dropna(how="all")

        raw_orders = pd.read_excel(
            self.excel_path, sheet_name=1, engine="openpyxl"
        ).dropna(how="all")

        return {"metrics": raw_metrics, "orders": raw_orders}


# ── STANDALONE TEST ────────────────────────────────────────

if __name__ == "__main__":
    data_dir = os.path.join(os.path.dirname(__file__), "..", "data")
    path = find_excel_path(data_dir)
    print(f"Excel encontrado: {path}")
    reader = ExcelReader(path)
    raw = reader.read_raw()
    for name, df in raw.items():
        print(f"\n{name}: {df.shape[0]} filas, {df.shape[1]} columnas")
        print(f"  Columnas: {list(df.columns)}")
