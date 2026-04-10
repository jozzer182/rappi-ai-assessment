"""
FILE: test_charts_export.py
PURPOSE: Smoke test para ChartBuilder, ExportManager y ChartCoordinator.
         Verifica que la cadena completa funciona sin Streamlit ni API key.
ROLE IN PROJECT: Solo desarrollo. No se importa en producción.
AI MAINTENANCE NOTES: Ejecutar con: python -m case_1_operations.src.test_charts_export
                      Si kaleido no está instalado, el test de PDF omite la imagen
                      y lo indica en consola sin fallar.
"""

import time
import numpy as np
import pandas as pd

from case_1_operations.src.chart_builder import ChartBuilder, WEEK_COLUMNS
from case_1_operations.src.export_manager import ExportManager
from case_1_operations.src.chart_coordinator import ChartCoordinator

# ── TEST DATA ────────────────────────────────────────────────────────────

def _make_test_df() -> pd.DataFrame:
    np.random.seed(42)
    data = {col: np.random.uniform(50, 200, 5) for col in WEEK_COLUMNS}
    data["ZONE"] = [f"Zone_{i}" for i in range(1, 6)]
    data["METRIC"] = ["Orders"] * 5
    return pd.DataFrame(data)


# ── RUNNER ───────────────────────────────────────────────────────────────

def _run(name: str, fn):
    t0 = time.perf_counter()
    try:
        result = fn()
        elapsed = (time.perf_counter() - t0) * 1000
        ok = result is not None and result is not False
        symbol = "✅" if ok else "❌"
        print(f"  {symbol} {name} ({elapsed:.0f}ms)")
        return result
    except Exception as exc:
        elapsed = (time.perf_counter() - t0) * 1000
        print(f"  ❌ {name} ({elapsed:.0f}ms) — {exc}")
        return None


def main():
    print("=" * 50)
    print("Smoke Test: Charts & Export")
    print("=" * 50)

    df = _make_test_df()
    builder = ChartBuilder()

    # 1. detect_chart_type — tendencia → line
    _run("detect_chart_type('tendencia') → line",
         lambda: builder.detect_chart_type("tendencia semanal", None, df) == "line")

    # 2. detect_chart_type — compara → bar
    _run("detect_chart_type('compara') → bar",
         lambda: builder.detect_chart_type("compara zonas", None, df) == "bar")

    # 3. build line chart
    fig_line = _run("build(line) → Figure",
                    lambda: builder.build("line", df, question="tendencia"))

    # 4. build bar chart
    fig_bar = _run("build(bar) → Figure",
                   lambda: builder.build("bar", df, question="ranking"))

    # 5. to_csv → bytes no vacíos
    csv_bytes = _run("to_csv() → bytes",
                     lambda: ExportManager.to_csv(df))
    if csv_bytes:
        _run(f"  CSV size = {len(csv_bytes)} bytes", lambda: len(csv_bytes) > 0)

    # 6. to_pdf → bytes > 1000
    pdf_bytes = _run("to_pdf() → bytes > 1000",
                     lambda: ExportManager.to_pdf(
                         answer="Análisis de tendencia semanal.\n## Resultados\n- Item 1\n**Bold**",
                         df=df, fig=fig_line, question="¿Cuál es la tendencia?"))
    if pdf_bytes:
        _run(f"  PDF size = {len(pdf_bytes)} bytes",
             lambda: len(pdf_bytes) > 1000)

    # 7. enrich_response — cadena completa
    coordinator = ChartCoordinator()
    mock_response = {
        "success": True,
        "answer": "Tendencia positiva en las últimas semanas.",
        "data": df,
        "chart_path": None,
        "chart_data": None,
        "error": None,
        "engine": "test",
    }
    enriched = _run("enrich_response() → enriched dict",
                    lambda: coordinator.enrich_response(mock_response, "tendencia zonas"))
    if enriched:
        _run("  plotly_fig present", lambda: enriched.get("plotly_fig") is not None)
        _run("  export_csv non-empty", lambda: len(enriched.get("export_csv", b"")) > 0)

    print("=" * 50)
    print("Done.")


if __name__ == "__main__":
    main()
