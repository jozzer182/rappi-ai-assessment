#!/usr/bin/env bash
# =============================================================================
# Competitive Intelligence Pipeline
# Runs NutJS scrapers for each address, then parses + uploads to Firestore.
#
# Usage:
#   ./run_pipeline.sh                    # All 20 addresses
#   ./run_pipeline.sh 1 5 8              # Specific addresses only
#   ADDRESSES="1 2 3" ./run_pipeline.sh  # Via env var
#
# Prerequisites (on the VM):
#   - Chrome running with --remote-debugging-port=9222 and Mexican proxy
#   - Node.js + NutJS installed in ~/nutjs-scraper/
#   - Python3 + parse_and_upload.py in ~/
#   - GOOGLE_APPLICATION_CREDENTIALS set
#   - DISPLAY set (for NutJS mouse/keyboard automation)
# =============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
NUTJS_DIR="$HOME/nutjs-scraper"
PARSER="$HOME/parse_and_upload.py"
LOG_DIR="$HOME/pipeline_logs"

# Firestore credentials — use key file if GOOGLE_APPLICATION_CREDENTIALS not set
export GOOGLE_APPLICATION_CREDENTIALS="${GOOGLE_APPLICATION_CREDENTIALS:-$HOME/rappiai-firestore-key.json}"

# Exclude GCP metadata server and Google APIs from Squid proxy so
# google-auth can reach Firestore without going through Decodo.
export NO_PROXY="metadata.google.internal,169.254.169.254,googleapis.com,oauth2.googleapis.com,accounts.google.com"
export no_proxy="$NO_PROXY"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
LOG_FILE="$LOG_DIR/pipeline_${TIMESTAMP}.log"

# Scraper wait time between platforms (seconds) — lets the page settle
WAIT_BETWEEN=10
# Wait time between addresses
WAIT_BETWEEN_ADDR=15

mkdir -p "$LOG_DIR"

log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*" | tee -a "$LOG_FILE"
}

# Determine which addresses to scrape
if [ $# -gt 0 ]; then
    ADDR_LIST="$*"
elif [ -n "${ADDRESSES:-}" ]; then
    ADDR_LIST="$ADDRESSES"
else
    ADDR_LIST=$(seq 1 20)
fi

log "=========================================="
log "PIPELINE START — $(date)"
log "Addresses: $ADDR_LIST"
log "=========================================="

TOTAL_OK=0
TOTAL_FAIL=0

for ADDR_NUM in $ADDR_LIST; do
    log ""
    log "--- Address $ADDR_NUM ---"

    # ── Rotate Decodo proxy port (random from 20001-20020) ────────────────
    PROXY_PORT=$((20001 + RANDOM % 20))
    log "  Rotating proxy → mx.decodo.com:$PROXY_PORT"
    if sudo /usr/local/bin/rotate-decodo-proxy "$PROXY_PORT" >> "$LOG_FILE" 2>&1; then
        log "  Proxy rotated OK (port $PROXY_PORT)"
    else
        log "  WARNING: proxy rotation failed, continuing with current port"
    fi
    sleep 3  # Give Squid time to reconnect with new upstream

    # Run each scraper sequentially
    for SCRAPER in rappi-set-address.mjs didi-set-address.mjs uber-set-address.mjs; do
        PLATFORM=$(echo "$SCRAPER" | cut -d'-' -f1)

        # DiDi bypassed (permanent ban)
        if [ "$SCRAPER" = "didi-set-address.mjs" ]; then
            log "  Skipping DiDi scraper (bypassed)"
            continue
        fi

        # Uber bypassed for address 20 (coverage issue)
        if [ "$SCRAPER" = "uber-set-address.mjs" ] && [ "$ADDR_NUM" = "20" ]; then
            log "  Skipping Uber scraper for address $ADDR_NUM (bypassed)"
            continue
        fi

        log "  Running $PLATFORM scraper (address $ADDR_NUM)..."

        if node "$NUTJS_DIR/$SCRAPER" "$ADDR_NUM" 2>&1 | tee -a "$LOG_FILE"; then
            log "  $PLATFORM scraper OK"
        else
            log "  WARNING: $PLATFORM scraper failed for address $ADDR_NUM"
        fi

        sleep "$WAIT_BETWEEN"
    done

    # Parse and upload
    log "  Parsing + uploading address $ADDR_NUM..."
    if python3 "$PARSER" --num "$ADDR_NUM" 2>&1 | tee -a "$LOG_FILE"; then
        log "  Upload OK for address $ADDR_NUM"
        TOTAL_OK=$((TOTAL_OK + 1))
    else
        log "  FAILED upload for address $ADDR_NUM"
        TOTAL_FAIL=$((TOTAL_FAIL + 1))
    fi

    # Wait before next address (page/session cooldown)
    if [ "$ADDR_NUM" != "$(echo $ADDR_LIST | awk '{print $NF}')" ]; then
        log "  Waiting ${WAIT_BETWEEN_ADDR}s before next address..."
        sleep "$WAIT_BETWEEN_ADDR"
    fi
done

log ""
log "=========================================="
log "PIPELINE COMPLETE — $(date)"
log "  OK: $TOTAL_OK  |  FAILED: $TOTAL_FAIL"
log "=========================================="
