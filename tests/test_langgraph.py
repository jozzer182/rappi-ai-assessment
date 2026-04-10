"""
FILE: test_langgraph.py
PURPOSE: Script de prueba para validar LangGraphEngine durante desarrollo.
ROLE IN PROJECT: Solo para desarrollo y debugging. No se importa en producción.
KEY CLASSES/FUNCTIONS: main() — ejecuta las 6 preguntas sugeridas.
DEPENDENCIES: data_loader.py, langgraph_engine.py
AI MAINTENANCE NOTES: Requiere ANTHROPIC_API_KEY en .env o como variable de entorno.
                      Ejecutar con: python -m case_1_operations.src.test_langgraph
"""

import os
import sys
import time

from dotenv import load_dotenv


def main():
    """Ejecuta las 6 preguntas sugeridas contra LangGraphEngine."""
    load_dotenv()

    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("⚠ ANTHROPIC_API_KEY no configurada. Configúrala en .env para probar.")
        sys.exit(0)

    try:
        from .data_loader import DataLoader
        from .excel_reader import find_excel_path
        from .langgraph_engine import LangGraphEngine
    except ImportError:
        from data_loader import DataLoader
        from excel_reader import find_excel_path
        from langgraph_engine import LangGraphEngine

    data_dir = os.path.join(os.path.dirname(__file__), "..", "data")
    excel_path = find_excel_path(data_dir)
    print(f"Excel: {excel_path}")

    loader = DataLoader(excel_path)
    print(f"Métricas: {len(loader.metrics_df)} filas | Órdenes: {len(loader.orders_df)} filas\n")

    engine = LangGraphEngine(loader)
    questions = engine.get_suggestions()

    for i, question in enumerate(questions, 1):
        print(f"{'=' * 60}")
        print(f"Pregunta {i}: {question}")
        print(f"{'=' * 60}")

        start = time.time()
        result = engine.ask(question)
        elapsed = time.time() - start

        print(f"  Intent: {result.get('intent', 'N/A')}")
        if result["success"]:
            print(f"  ✓ Respuesta ({elapsed:.1f}s):\n{result['answer'][:500]}")
            if result.get("chart_data"):
                print(f"  Chart data: {result['chart_data'].get('type', 'N/A')}")
            if result.get("suggested_followups"):
                print(f"  Followups: {result['suggested_followups']}")
        else:
            print(f"  ✗ Error: {result['error']}")
        print()

    print("── Test de memoria conversacional ──")
    engine.clear_memory()
    print("Memoria limpiada OK\n")


if __name__ == "__main__":
    main()
