$gcloud = "C:\Users\jlzdz\AppData\Local\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
echo y | & $gcloud compute scp "f:\code\python\rappi-ai-assessment\case_1_operations\src\pandasai_engine.py" rappi-ai-v2:/tmp/pandasai_engine.py --zone=us-central1-b
echo y | & $gcloud compute ssh rappi-ai-v2 --zone=us-central1-b --command="sudo docker cp /tmp/pandasai_engine.py rappi-app:/app/case_1_operations/src/pandasai_engine.py && sudo docker restart rappi-app"
