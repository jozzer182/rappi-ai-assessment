# ── Base image ───────────────────────────────────────────────────────────────
FROM python:3.11-slim

# ── Working directory ────────────────────────────────────────────────────────
WORKDIR /app

# ── Install curl for healthcheck ─────────────────────────────────────────────
RUN apt-get update && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*

# ── Install Python dependencies first (layer caching) ────────────────────────
# This layer only rebuilds when requirements.txt changes, not on code changes
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# ── Copy project files ───────────────────────────────────────────────────────
# Streamlit app
COPY Home.py ./Home.py
COPY .streamlit ./.streamlit
COPY pages ./pages

# Case documents (downloadable from the app)
COPY docs ./docs

# Case 1 source code + data (needed by the Streamlit page)
COPY case_1_operations ./case_1_operations

# Case 2 analysis data (needed by the Case 2 page)
COPY case_2_competitive ./case_2_competitive

# ── Environment variables ────────────────────────────────────────────────────
ENV PYTHONUNBUFFERED=1 \
    STREAMLIT_SERVER_HEADLESS=true \
    STREAMLIT_SERVER_PORT=8501 \
    STREAMLIT_SERVER_ADDRESS=0.0.0.0 \
    STREAMLIT_BROWSER_GATHER_USAGE_STATS=false

# ── Expose the Streamlit port ────────────────────────────────────────────────
EXPOSE 8501

# ── Healthcheck: verify Streamlit is responding ──────────────────────────────
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
    CMD curl --fail http://localhost:8501/_stcore/health || exit 1

# ── Entrypoint ───────────────────────────────────────────────────────────────
ENTRYPOINT ["streamlit", "run", "Home.py"]
