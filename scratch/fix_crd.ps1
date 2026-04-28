$script = @'
#!/bin/bash
echo === MACHINE TYPE ===
curl -s -H "Metadata-Flavor: Google" http://metadata.google.internal/computeMetadata/v1/instance/machine-type 2>/dev/null
echo

echo === CPU ===
nproc
lscpu | grep -E "Model name|CPU\(s\)|Thread|Core"

echo
echo === MEMORY ===
free -h

echo
echo === DISK ===
df -h /

echo
echo === OS ===
cat /etc/os-release | head -5
'@

$bytes = [System.Text.Encoding]::UTF8.GetBytes($script)
$b64 = [Convert]::ToBase64String($bytes)

$gcloud = "C:\Users\jlzdz\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
echo y | & $gcloud compute ssh rappi-ai-v2 --zone=us-central1-b --command="echo $b64 | base64 -d | bash"
