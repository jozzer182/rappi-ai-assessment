#!/bin/bash
# FILE: check_deployment.sh
# PURPOSE: Verifica que el despliegue en la VM esté saludable.
# USAGE: bash scripts/check_deployment.sh
# AI MAINTENANCE NOTES: Ejecutar después de deploy_to_vm.sh o ante cualquier
#   duda sobre el estado de la app en producción.

VM_NAME="${VM_NAME:-rappi-ai-assessment}"
VM_ZONE="${VM_ZONE:-us-central1-a}"
CONTAINER_NAME="${CONTAINER_NAME:-rappi-app}"
PORT="${PORT:-8501}"

# Get VM external IP
VM_IP=$(gcloud compute instances describe "$VM_NAME" --zone="$VM_ZONE" \
  --format='get(networkInterfaces[0].accessConfigs[0].natIP)' 2>/dev/null)

if [ -z "$VM_IP" ]; then
  echo "ERROR: Could not get VM IP. Is the VM running?"
  exit 1
fi

echo "=== VM: $VM_NAME ($VM_IP) ==="

echo ""
echo "=== Estado del contenedor ==="
echo y | gcloud compute ssh "$VM_NAME" --zone="$VM_ZONE" \
  --command="sudo docker ps -f name=${CONTAINER_NAME}"

echo ""
echo "=== Últimas 30 líneas de logs ==="
echo y | gcloud compute ssh "$VM_NAME" --zone="$VM_ZONE" \
  --command="sudo docker logs ${CONTAINER_NAME} --tail 30"

echo ""
echo "=== Health check HTTP ==="
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" \
  --max-time 15 "http://${VM_IP}:${PORT}/_stcore/health")
if [ "$HTTP_STATUS" = "200" ]; then
  echo "App responde correctamente (HTTP $HTTP_STATUS)"
else
  echo "App no responde (HTTP $HTTP_STATUS). Revisar logs arriba."
fi

echo ""
echo "=== Firewall rules ==="
gcloud compute firewall-rules list --filter="allowed~${PORT}" --format="table(name,allowed,targetTags)"
