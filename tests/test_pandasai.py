"""
FILE: test_pandasai.py
PURPOSE: Script de prueba para validar PandasAIEngine durante desarrollo.
ROLE IN PROJECT: Solo para desarrollo y debugging. No se importa en producción.
KEY CLASSES/FUNCTIONS: main() — ejecuta 3 preguntas de ejemplo.
DEPENDENCIES: data_loader.py (DataLoader), pandasai_engine.py (PandasAIEngine)
AI MAINTENANCE NOTES: Requiere ANTHROPIC_API_KEY en .env o como variable de entorno.
                      Si la API key no está configurada, el script termina con aviso.
                      Ejecutar con: python -m case_1_operations.src.test_pandasai
"""

import os
import sys

from dotenv import load_dotenv


def main():
    """Ejecuta las primeras 3 preguntas sugeridas contra PandasAIEngine."""
    load_dotenv()

    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("⚠ ANTHROPIC_API_KEY no configurada. Configúrala en .env para probar.")
        sys.exit(0)

    try:
        from .data_loader import DataLoader
        from .excel_reader import find_excel_path
        from .pandasai_engine import PandasAIEngine
    except ImportError:
        from data_loader import DataLoader
        from excel_reader import find_excel_path
        from pandasai_engine import PandasAIEngine

    # ── LOAD DATA ──────────────────────────────────────────────────────

    data_dir = os.path.join(os.path.dirname(__file__), "..", "data")
    excel_path = find_excel_path(data_dir)
    print(f"Excel: {excel_path}")

    loader = DataLoader(excel_path)
    print(f"Métricas: {len(loader.metrics_df)} filas | Órdenes: {len(loader.orders_df)} filas\n")

    # ── RUN QUESTIONS ──────────────────────────────────────────────────

    engine = PandasAIEngine(loader)
    questions = engine.get_suggestions()[:3]

    for i, question in enumerate(questions, 1):
        print(f"{'=' * 60}")
        print(f"Pregunta {i}: {question}")
        print(f"{'=' * 60}")

        result = engine.ask(question)

        if result["success"]:
            print(f"✓ Respuesta: {result['answer'][:500]}")
            if result["data"] is not None:
                print(f"  Data shape: {result['data'].shape}")
            if result["chart_path"]:
                print(f"  Chart: {result['chart_path']}")
        else:
            print(f"✗ Error: {result['error']}")

        print()


if __name__ == "__main__":
    main()
