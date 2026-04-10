# GCP Deployment — Lessons Learned

> **Date:** April 9, 2026  
> **Project:** rappi-ai-assessment  
> **VM:** e2-micro, us-central1-a, Ubuntu 22.04  
> **Static IP:** 34.57.60.138  
> **App URL:** http://34.57.60.138:8501

---

## Deployment Summary

Deployed a Streamlit Docker container (`rappi-ai-bot:latest`, ~743MB) to a GCP free-tier e2-micro VM via Artifact Registry.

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

## Architecture Decisions

| Decision                   | Rationale                                                                         |
| -------------------------- | --------------------------------------------------------------------------------- |
| e2-micro                   | Free tier eligible. Sufficient for running (not building) Streamlit + 1 container |
| Artifact Registry          | Build locally → push → pull on VM. Avoids OOM on e2-micro                         |
| `--restart unless-stopped` | Container auto-restarts on crash or VM reboot                                     |
| Static IP                  | Prevents IP change on VM stop/start. Free when assigned to running VM             |
| Port 8501 direct           | No reverse proxy needed for assessment. Add Nginx + SSL for production            |

---

## Key GCP Resources Created

```
Project:     rappi-ai-assessment
VM:          rappi-ai-assessment (e2-micro, us-central1-a)
Static IP:   rappi-static-ip → 34.57.60.138
Firewall:    allow-streamlit (tcp:8501, tag: streamlit)
Artifact:    rappi-repo (us-central1)
Image:       us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest
Container:   rappi-app (port 8501, ANTHROPIC_API_KEY env var)
```

---

## Quick Reference Commands

```bash
# SSH into VM
echo y | gcloud compute ssh rappi-ai-assessment --zone=us-central1-a

# View container logs
echo y | gcloud compute ssh rappi-ai-assessment --zone=us-central1-a --command="sudo docker logs -f rappi-app"

# Restart container
echo y | gcloud compute ssh rappi-ai-assessment --zone=us-central1-a --command="sudo docker restart rappi-app"

# Update app (local machine — build from project root)
docker build -t rappi-ai-bot:latest -f rappi-ai-bot/Dockerfile .
docker tag rappi-ai-bot:latest us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest
docker push us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest

# Update app (on VM)
echo y | gcloud compute ssh rappi-ai-assessment --zone=us-central1-a --command="sudo docker pull us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest && sudo docker stop rappi-app && sudo docker rm rappi-app && sudo docker run -d --name rappi-app --restart unless-stopped -p 8501:8501 -e ANTHROPIC_API_KEY=YOUR_KEY us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo/rappi-ai-bot:latest"

# Complete teardown
gcloud compute instances delete rappi-ai-assessment --zone=us-central1-a --quiet
gcloud compute firewall-rules delete allow-streamlit --quiet
gcloud compute addresses delete rappi-static-ip --region=us-central1 --quiet
gcloud artifacts repositories delete rappi-repo --location=us-central1 --quiet
```
