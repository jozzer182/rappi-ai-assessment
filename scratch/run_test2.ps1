$fileBytes = [System.IO.File]::ReadAllBytes("f:\code\python\rappi-ai-assessment\scratch\test_pandasai.py")
$b64 = [Convert]::ToBase64String($fileBytes)

$script = @"
#!/bin/bash
echo $b64 | base64 -d > /tmp/test_pandasai.py
sudo docker cp /tmp/test_pandasai.py rappi-app:/app/test_pandasai.py
sudo docker exec rappi-app python /app/test_pandasai.py
"@

$scriptBytes = [System.Text.Encoding]::UTF8.GetBytes($script)
$scriptB64 = [Convert]::ToBase64String($scriptBytes)

$gcloud = "C:\Users\jlzdz\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
echo y | & $gcloud compute ssh rappi-ai-v2 --zone=us-central1-b --command="echo $scriptB64 | base64 -d | bash"
