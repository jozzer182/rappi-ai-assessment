"""
FILE: pandasai_llm_wrapper.py
PURPOSE: Wrapper que conecta PandasAI con Claude (Anthropic) como LLM backend.
         Implementa el contrato LLM que PandasAI necesita para generar código Python.
ROLE IN PROJECT: Adaptador entre PandasAI y la API de Anthropic. Solo se instancia
                 desde pandasai_engine.py, no se usa directamente.
KEY CLASSES/FUNCTIONS: ClaudeWrapper (hereda de pandasai LLM base)
DEPENDENCIES: Ninguna interna. Externas: anthropic, pandasai.
AI MAINTENANCE NOTES: Si PandasAI >= 2.0 ya soporta Anthropic nativamente,
                      este archivo puede eliminarse y pandasai_engine.py importará
                      directamente. Verificar con: from pandasai.llm import Anthropic.
                      El método call() debe retornar SOLO el código Python como string,
                      sin markdown ni backticks.
"""

import re
import time


# ── NATIVE CHECK ──────────────────────────────────────────────────────

try:
    from pandasai.llm import Anthropic as ClaudeWrapper  # noqa: F401
except ImportError:
    # No native Anthropic support in this PandasAI version.
    # Custom implementation below.

    import anthropic
    from pandasai.llm.base import LLM

    # ── CUSTOM WRAPPER ────────────────────────────────────────────────

    class ClaudeWrapper(LLM):
        """Wrapper de Anthropic Claude para PandasAI.
        Implementa call() → str con código Python limpio.
        Reintenta 1 vez si hay RateLimitError.
        """

        def __init__(self, api_key: str, model: str = "claude-sonnet-4-5"):
            self.api_key = api_key
            self.model = model
            self._client = anthropic.Anthropic(api_key=api_key)

        @property
        def type(self) -> str:
            return "claude"

        def call(self, instruction, context=None) -> str:
            """Envía prompt a Claude y retorna texto limpio (sin backticks).
            Reintenta 1 vez tras 5s si hay RateLimitError.
            """
            prompt = (
                instruction.to_string()
                if hasattr(instruction, "to_string")
                else str(instruction)
            )
            response = self._call_api(prompt)
            text = response.content[0].text
            return self._strip_code_fences(text)

        def _call_api(self, prompt: str):
            """Llama a la API de Anthropic. Reintenta 1 vez si RateLimitError."""
            try:
                return self._client.messages.create(
                    model=self.model,
                    max_tokens=2048,
                    messages=[{"role": "user", "content": prompt}],
                )
            except anthropic.RateLimitError:
                time.sleep(5)
                return self._client.messages.create(
                    model=self.model,
                    max_tokens=2048,
                    messages=[{"role": "user", "content": prompt}],
                )

        @staticmethod
        def _strip_code_fences(text: str) -> str:
            """Elimina bloques ```python ... ``` del texto."""
            text = re.sub(r"^```(?:python)?\s*\n", "", text.strip())
            text = re.sub(r"\n```\s*$", "", text)
            return text.strip()
