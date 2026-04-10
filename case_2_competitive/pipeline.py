"""Pipeline de scraping competitivo.

El scraping se ejecuta mediante skills de OpenClaw en la VM (rappi-ai-v2),
no mediante scrapers Python tradicionales. Ver:
  - skills/full-scrape-pipeline/SKILL.md → super-skill que ejecuta las 3 plataformas
  - skills/rappi-scraper/SKILL.md
  - skills/didi-scraper/SKILL.md
  - skills/ubereats-scraper/SKILL.md

El parsing del HTML descargado se hace con parse_and_upload.py.
"""
