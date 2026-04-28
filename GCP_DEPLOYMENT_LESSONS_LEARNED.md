# GCP Deployment — Lessons Learned

> **Date:** April 9, 2026  
> **Project:** rappi-ai-assessment  
> **VM:** rappi-ai-v2, e2-micro (2 vCPU, 1GB RAM), us-central1-b, Ubuntu 22.04  
> **Static IP:** 34.172.81.124  
> **App URL:** http://34.172.81.124:8501

---

## Deployment Summary

Deployed a Streamlit Docker container (`rappi-ai-bot:latest`, ~743MB) to a GCP e2-micro VM via Artifact Registry.

---

## Problems Encountered & Solutions

### 1. PowerShell comma-separated `--tags` parsed as spaces

**Problem:** `gcloud compute instances create ... --tags=http-server,https-server,streamlit` — PowerShell splits the comma-separated values into space-separated arguments, causing GCP to receive `'http-server https-server streamlit'` as a single tag.

**Error:**

```
Invalid value for field 'resource.tags.items[0]': 'http-server https-server streamlit'.
Must be a match of regex '(?:[a-z](?:[-a-z0-9]{0,61}[a-z0-9])?)'
```

**Solution:** Wrap the entire flag in double quotes:

```powershell
"--tags=http-server,https-server,streamlit"
```

**Rule:** In PowerShell, always quote gcloud flags that contain commas.

---

### 2. New GCP project requires billing before enabling APIs

**Problem:** `gcloud services enable compute.googleapis.com` fails on a brand-new project with no billing account linked.

**Error:**

```
FAILED_PRECONDITION: Billing account for project '...' is not found.
Billing must be enabled for activation of service(s)
```

**Solution:**

```powershell
# List available billing accounts
gcloud billing accounts list

# Link billing to project
gcloud billing projects link PROJECT_ID --billing-account=ACCOUNT_ID
```

**Rule:** Always link billing immediately after `gcloud projects create`.

---

### 3. Windows `gcloud compute ssh` uses PuTTY/plink, not OpenSSH

**Problem:** `-o StrictHostKeyChecking=no` (OpenSSH flag) does not work. `plink` has its own host key management.

**Error:**

```
plink: unknown option "-o"
```

**Solution:** Pipe `echo y |` before the gcloud ssh command to auto-accept the host key:

```powershell
echo y | gcloud compute ssh INSTANCE --zone=ZONE --command="your command"
```

**Rule:** On Windows, always prefix `echo y |` to `gcloud compute ssh` commands to handle the plink host key prompt.

---

### 4. `gcloud compute ssh --command` with `&&` gets simplified to `;`

**Problem:** The terminal tool (and sometimes PowerShell) converts `&&` to `;` inside `--command` strings. This means a failing command won't stop subsequent commands.

**Solution:** Be aware of this behavior. If strict error handling is needed, wrap commands in a bash script or use `set -e` at the start:

```powershell
echo y | gcloud compute ssh INSTANCE --zone=ZONE --command="set -e; cmd1; cmd2; cmd3"
```

---

### 5. `sudo docker pull` doesn't use the user's Docker credentials

**Problem:** Running `gcloud auth configure-docker` as the user, then `sudo docker pull` — Docker running as root doesn't see the user's `~/.docker/config.json`.

**Error:**

```
Unauthenticated request. Unauthenticated requests do not have permission
"artifactregistry.repositories.downloadArtifacts"
```

**Solution:** Run the auth configuration as root too:

```bash
sudo gcloud auth configure-docker us-central1-docker.pkg.dev --quiet
sudo docker pull IMAGE
```

**Rule:** If using `sudo docker`, credentials must also be configured with `sudo`.

---

### 6. Access config name is `external-nat` not `External NAT`

**Problem:** When removing the ephemeral IP to assign a static one, the documented `--access-config-name="External NAT"` doesn't match the actual config name on the instance.

**Error:**

```
Invalid access config name `External NAT` as the access config name in instance is `external-nat`.
```

**Solution:** Use lowercase with hyphen:

```powershell
gcloud compute instances delete-access-config INSTANCE --zone=ZONE --access-config-name="external-nat"
```

**Rule:** Always use `external-nat` (lowercase, hyphenated) as the access config name.

---

### 7. After IP change, SSH host key must be re-accepted

**Problem:** After swapping from ephemeral to static IP, plink's cached host key is for the old IP. SSH to the new IP requires accepting the key again.

**Symptom:** `FATAL ERROR: Network error: Connection refused` (initially while VM is booting), then host key prompt once VM is up.

**Solution:** Use `echo y |` prefix again, or wait for VM to fully boot (~30-60 seconds after `instances start`).

---

### 8. e2-micro is too weak to build Docker images

**Problem:** Building a Docker image with `pip install` on e2-micro (1GB RAM) is extremely slow and often gets OOM-killed.

**Solution:** Build locally, push to Artifact Registry, pull on VM. Always use **Option A** (Artifact Registry push/pull), not Option B (scp + build on VM).

---

### 9. SSH from Windows: gcloud path has spaces, quoting is fragile

**Problem:** On this machine, `gcloud` is not in PATH. The full path contains spaces (`C:\Users\jlzdz\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd`), which breaks in bash, cmd.exe, and PowerShell in different ways. Additionally, passing complex `--command` strings with quotes, sed expressions, or special characters gets mangled through the PowerShell → gcloud → plink → bash chain.

**What doesn't work:**
- Bash: `"/c/Users/jlzdz/AppData/Local/Google/Cloud SDK/google-cloud-sdk/bin/gcloud.cmd"` — breaks on spaces even when quoted
- cmd.exe: Quotes inside `--command` get eaten or misinterpreted
- `.bat` files with `call gcloud`: output sometimes doesn't appear

**What works — PowerShell with `&` operator:**

```powershell
powershell.exe -ExecutionPolicy Bypass -Command "echo y | & 'C:\Users\jlzdz\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd' compute ssh rappi-ai-v2 --zone=us-central1-b --command='simple command here'"
```

**For complex commands (sed, quotes, special chars) — use base64 encoding:**

```powershell
# 1. Write the script, encode it:
#    echo '#!/bin/bash
#    sudo sed -i "82s/.*/DEFAULT_SIZES = \"1280x720\"/" /opt/google/chrome-remote-desktop/chrome-remote-desktop
#    ' | base64
#
# 2. Pass the base64 string in --command:
powershell.exe -ExecutionPolicy Bypass -Command "echo y | & 'C:\Users\jlzdz\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd' compute ssh rappi-ai-v2 --zone=us-central1-b --command='echo BASE64STRING | base64 -d | bash'"
```

**For commands without IAP (VM has external IP):** Same pattern, just remove `echo y |` if the host key is already cached.

**Note:** gcloud defaults to IAP tunneling when no external IP is found (`External IP address was not found; defaulting to using IAP tunneling.`). This is normal and works fine, just slightly slower.

**Rule:** Always use PowerShell with the `&` call operator for gcloud on this machine. For anything beyond a simple one-liner, base64-encode the remote script to avoid quoting hell.

---

### 10. Chrome Remote Desktop resolution defaults to client window size

**Problem:** When connecting via Chrome Remote Desktop, the VM display adapts to the client's window size (e.g., 1200x~1000), instead of a fixed resolution like 1280x720. The CRD host binary has a native desktop resizer (`libXrandr`) that dynamically changes the resolution via xrandr every time a client connects.

**Root cause:** Two things combine to cause this:
1. `DEFAULT_SIZES` in `/opt/google/chrome-remote-desktop/chrome-remote-desktop` (line 82) defaults to `"1600x1200,3840x2560"`
2. The Python script enables RandR support (`server_supports_randr = True`, `randr_add_sizes = True`), which allows the native host binary to dynamically resize the display to match the client window

**Solution (requires VM stop/start):**

**VM:** `rappi-ai-v2` (us-central1-b)

1. Change `DEFAULT_SIZES` to the desired fixed resolution:

```bash
# SSH into VM
echo y | gcloud compute ssh rappi-ai-v2 --zone=us-central1-b

# Edit line 82 — change DEFAULT_SIZES to a single fixed resolution
sudo sed -i '82s/.*/DEFAULT_SIZES = "1280x720"/' /opt/google/chrome-remote-desktop/chrome-remote-desktop

# Verify
sed -n '82p' /opt/google/chrome-remote-desktop/chrome-remote-desktop
# Should output: DEFAULT_SIZES = "1280x720"
```

2. Disable RandR so the host binary cannot dynamically resize:

```bash
sudo sed -i 's/self.server_supports_randr = True/self.server_supports_randr = False/g' /opt/google/chrome-remote-desktop/chrome-remote-desktop
sudo sed -i 's/self.randr_add_sizes = True/self.randr_add_sizes = False/g' /opt/google/chrome-remote-desktop/chrome-remote-desktop
```

3. Fix Xvfb display :99 (used by the headless scraper):

```bash
sudo sed -i 's/1920x1080x24/1280x720x24/' /etc/systemd/system/xvfb.service
sudo systemctl daemon-reload
```

4. Stop and start the VM (the CRD systemd service is masked, so `systemctl restart` won't work):

```bash
gcloud compute instances stop rappi-ai-v2 --zone=us-central1-b --quiet
gcloud compute instances start rappi-ai-v2 --zone=us-central1-b
```

5. Verify after reconnecting:

```bash
xrandr --display :20   # CRD display — should show 1280x720
xrandr --display :99   # Xvfb scraper — should show 1280x720
```

**Rule:** To force a fixed CRD resolution: (1) set `DEFAULT_SIZES` to a single resolution, (2) disable RandR (`server_supports_randr = False`, `randr_add_sizes = False`), and (3) stop/start the VM.

---

## Architecture Decisions

| Decision                   | Rationale                                                                         |
| -------------------------- | --------------------------------------------------------------------------------- |
| e2-micro                   | Downgraded from e2-standard-2 to save budget. Sufficient for running Streamlit + 1 container |
| Artifact Registry          | Build locally → push → pull on VM. Avoids OOM on smaller VMs                         |
| `--restart unless-stopped` | Container auto-restarts on crash or VM reboot                                     |
| Static IP                  | Prevents IP change on VM stop/start. Free when assigned to running VM             |
| Port 8501 direct           | No reverse proxy needed for assessment. Add Nginx + SSL for production            |

---

## Key GCP Resources Created

```
Project:     rappi-ai-assessment
VM:          rappi-ai-v2 (us-central1-b) — rappi-ai-assessment fue eliminada
Static IP:   rappi-static-ip → 34.172.81.124
Firewall:    allow-streamlit (tcp:8501, tag: streamlit)
Artifact:    rappi-repo (us-central1)
Image:       us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest
Container:   rappi-app (port 8501, ANTHROPIC_API_KEY env var)
```

---

## Quick Reference Commands

```bash
# SSH into VM
echo y | gcloud compute ssh rappi-ai-v2 --zone=us-central1-b

# View container logs
echo y | gcloud compute ssh rappi-ai-v2 --zone=us-central1-b --command="sudo docker logs -f rappi-app"

# Restart container
echo y | gcloud compute ssh rappi-ai-v2 --zone=us-central1-b --command="sudo docker restart rappi-app"

# Update app (local machine — build from project root)
docker build -t rappi-ai-bot:latest -f rappi-ai-bot/Dockerfile .
docker tag rappi-ai-bot:latest us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest
docker push us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest

# Update app (on VM)
echo y | gcloud compute ssh rappi-ai-v2 --zone=us-central1-b --command="sudo docker pull us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest && sudo docker stop rappi-app && sudo docker rm rappi-app && sudo docker run -d --name rappi-app --restart unless-stopped -p 8501:8501 -e ANTHROPIC_API_KEY=YOUR_KEY us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest"

# Complete teardown
gcloud compute instances delete rappi-ai-v2 --zone=us-central1-b --quiet
gcloud compute firewall-rules delete allow-streamlit --quiet
gcloud compute addresses delete rappi-static-ip --region=us-central1 --quiet
gcloud artifacts repositories delete rappi-repo --location=us-central1 --quiet
```
