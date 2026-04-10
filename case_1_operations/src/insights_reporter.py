"""
FILE: insights_reporter.py
PURPOSE: Orquesta InsightsCalculator y enriquece resultados con Claude
         (oportunidades de negocio). Genera el reporte ejecutivo final.
ROLE IN PROJECT: Segunda mitad del sistema de insights. Une cálculos estadísticos
                 con narración de Claude para producir el dict que consume la UI.
KEY CLASSES/FUNCTIONS: InsightsReporter, InsightsReporter.generate_report() → dict
DEPENDENCIES: insights_calculator.py (InsightsCalculator), data_loader.py
AI MAINTENANCE NOTES: generate_report() puede tardar 15-30s por la llamada a Claude.
                      La UI lo cachea en session_state para no regenerar.
                      Si Claude no está disponible, retorna reporte sin "opportunities"
                      e incluye "opportunities_error": str para que la UI lo muestre.
"""

import json
import os
from datetime import datetime, timezone

import anthropic

from .data_loader import DataLoader
from .insights_calculator import InsightsCalculator


# ── CONSTANTS ───────────────────────────────────────────────────────

OPPORTUNITIES_PROMPT_TEMPLATE = """You are a senior business analyst at Rappi.
Given these operational findings, identify 3-5 actionable business opportunities.

FINDINGS:
{findings_summary}

Return ONLY valid JSON (no markdown, no backticks, no explanation). Format:
[{{"title": "short title", "finding": "what data shows", "impact": "business impact", "recommendation": "specific action"}}]"""

CLAUDE_MODEL = "claude-sonnet-4-20250514"
MAX_TOKENS = 1024


# ── MAIN CLASS ──────────────────────────────────────────────────────


class InsightsReporter:
    """Orquesta cálculos estadísticos y enriquecimiento con Claude."""

    def __init__(self, data_loader: DataLoader):
        """Valida ANTHROPIC_API_KEY y crea calculator + Claude client."""
        api_key = os.environ.get("ANTHROPIC_API_KEY")
        if not api_key:
            raise EnvironmentError(
                "ANTHROPIC_API_KEY no encontrada. Configúrala en .env o como "
                "variable de entorno en la VM."
            )
        self.calculator = InsightsCalculator(data_loader)
        self.claude = anthropic.Anthropic(api_key=api_key)
        self.data_loader = data_loader

    # ── PUBLIC ──────────────────────────────────────────────

    def generate_report(self) -> dict:
        """Ejecuta todos los cálculos y llama a Claude para oportunidades.
        Si Claude falla: {"opportunities":[], "opportunities_error":str}.
        """
        anomalies = self.calculator.find_anomalies()
        trends = self.calculator.find_concerning_trends()
        benchmarking = self.calculator.find_benchmarking()
        correlations = self.calculator.find_correlations()

        opportunities, opp_error = self._get_opportunities(anomalies, trends)

        stats = self.data_loader.get_summary_stats()
        return {
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "summary": {
                "total_zones": len(stats["zones"]),
                "anomalies_detected": len(anomalies),
                "concerning_trends": len(trends.get("deteriorating", [])),
                "report_period": "L8W → L0W",
            },
            "anomalies": anomalies,
            "concerning_trends": trends,
            "benchmarking": benchmarking,
            "correlations": correlations,
            "opportunities": opportunities,
            "opportunities_error": opp_error,
        }

    # ── PRIVATE ─────────────────────────────────────────────

    def _get_opportunities(self, anomalies: list, trends: dict) -> tuple:
        """Llama a Claude para generar oportunidades. Retorna (list, error|None)."""
        try:
            summary = self._build_opportunities_summary(anomalies, trends)
            prompt = OPPORTUNITIES_PROMPT_TEMPLATE.format(findings_summary=summary)

            response = self.claude.messages.create(
                model=CLAUDE_MODEL,
                max_tokens=MAX_TOKENS,
                messages=[{"role": "user", "content": prompt}],
            )
            text = response.content[0].text.strip()
            return json.loads(text), None

        except json.JSONDecodeError:
            return [], "Claude returned invalid JSON for opportunities."
        except Exception as exc:
            return [], f"Could not generate opportunities: {exc}"

    def _build_opportunities_summary(self, anomalies: list, trends: dict) -> str:
        """Construye resumen ~200 palabras con top anomalías y tendencias."""
        lines = []

        top_anomalies = anomalies[:5]
        if top_anomalies:
            lines.append("TOP ANOMALIES (week-over-week changes):")
            for a in top_anomalies:
                lines.append(
                    f"  - {a['zone']} ({a['country']}): {a['metric']} "
                    f"changed {a['change_pct']:+.1f}% ({a['direction']})"
                )

        deteriorating = trends.get("deteriorating", [])[:5]
        if deteriorating:
            lines.append("\nDETERIORATING TRENDS (3 consecutive weeks declining):")
            for t in deteriorating:
                vals = " → ".join(f"{v:.3f}" for v in t["values"])
                lines.append(
                    f"  - {t['zone']} ({t['country']}): {t['metric']} [{vals}]"
                )

        improving = trends.get("improving", [])[:3]
        if improving:
            lines.append("\nIMPROVING TRENDS:")
            for t in improving:
                vals = " → ".join(f"{v:.3f}" for v in t["values"])
                lines.append(
                    f"  - {t['zone']} ({t['country']}): {t['metric']} [{vals}]"
                )

        return "\n".join(lines) if lines else "No significant findings detected."
