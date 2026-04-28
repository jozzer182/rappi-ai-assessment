#!/usr/bin/env bash
set -euo pipefail

# Install rotate script
sudo mv /home/jlzdz/rotate-decodo-proxy /usr/local/bin/rotate-decodo-proxy
sudo chmod +x /usr/local/bin/rotate-decodo-proxy
echo "Script installed at /usr/local/bin/rotate-decodo-proxy"

# Add sudoers rule (NOPASSWD so cron can run it)
echo "jlzdz ALL=(ALL) NOPASSWD: /usr/local/bin/rotate-decodo-proxy" | sudo tee /etc/sudoers.d/rotate-proxy > /dev/null
sudo chmod 440 /etc/sudoers.d/rotate-proxy
sudo visudo -c && echo "sudoers OK"

# Make pipeline executable
chmod +x /home/jlzdz/run_pipeline.sh
echo "run_pipeline.sh is executable"

# Quick test: rotate to port 20007
echo "Testing rotation to port 20007..."
sudo /usr/local/bin/rotate-decodo-proxy 20007
echo "Test passed"

# Verify squid config
grep "cache_peer" /etc/squid/squid.conf
