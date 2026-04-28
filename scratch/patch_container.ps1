$fileBytes = [System.IO.File]::ReadAllBytes("f:\code\python\rappi-ai-assessment\case_1_operations\src\pandasai_engine.py")
$b64 = [Convert]::ToBase64String($fileBytes)

$script = @"
#!/bin/bash
echo $b64 | base64 -d > /tmp/pandasai_engine.py
sudo docker cp /tmp/pandasai_engine.py rappi-app:/app/case_1_operations/src/pandasai_engine.py
sudo docker restart rappi-app
"@

$scriptBytes = [System.Text.Encoding]::UTF8.GetBytes($script)
$scriptB64 = [Convert]::ToBase64String($scriptBytes)

$gcloud = "C:\Users\jlzdz\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
echo y | & $gcloud compute ssh rappi-ai-v2 --zone=us-central1-b --command="echo $scriptB64 | base64 -d | bash"
