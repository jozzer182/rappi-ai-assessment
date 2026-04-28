#!/usr/bin/env bash
# =============================================================================
# Setup cron jobs for the competitive intelligence pipeline on the GCP VM.
#
# Schedules 2 daily runs at Mexican meal peak hours.
# NOTE: The VM timezone is America/Mexico_City (CST, UTC-6) — cron times are LOCAL.
#   - Almuerzo:  1:00 PM CST  → cron 0 13
#   - Cena:      8:00 PM CST  → cron 0 20
#
# Usage (run ON the VM):
#   bash setup_cron.sh                   # All 20 addresses
#   ADDRESSES="1 2 5 8" bash setup_cron.sh  # Specific addresses
#
# To deploy from Windows:
#   gcloud compute ssh rappi-ai-v2 --zone=us-central1-b --command="bash ~/setup_cron.sh"
# =============================================================================
set -euo pipefail

PIPELINE="$HOME/run_pipeline.sh"
ADDRESSES="${ADDRESSES:-}"

# Build the command
if [ -n "$ADDRESSES" ]; then
    CMD="ADDRESSES=\"$ADDRESSES\" $PIPELINE"
else
    CMD="$PIPELINE"
fi

# Environment vars needed by the pipeline
ENV_BLOCK="DISPLAY=:20 GOOGLE_APPLICATION_CREDENTIALS=$HOME/rappiai-firestore-key.json PATH=/usr/local/bin:/usr/bin:/bin:/usr/local/lib/nodejs/bin"

# Remove old pipeline crons and their comment block, preserve other cron entries
EXISTING=$(crontab -l 2>/dev/null \
  | grep -v 'run_pipeline.sh' \
  | grep -v 'Competitive Intelligence Pipeline' \
  | grep -v 'Almuerzo' \
  | grep -v 'Cena' \
  || true)

# Write new crontab
cat <<EOF | crontab -
$EXISTING

# ── Competitive Intelligence Pipeline (2x/day, Mexican peak hours) ──
# Almuerzo — 1:00 PM CST (VM timezone = America/Mexico_City)
0 13 * * * $ENV_BLOCK $CMD >> \$HOME/pipeline_logs/cron_almuerzo.log 2>&1

# Cena — 8:00 PM CST (VM timezone = America/Mexico_City)
0 20 * * * $ENV_BLOCK $CMD >> \$HOME/pipeline_logs/cron_cena.log 2>&1
EOF

echo "Cron jobs installed. Current crontab:"
crontab -l
echo ""
echo "Logs will be at: ~/pipeline_logs/cron_*.log"
