#!/bin/bash
# FILE: deploy_to_vm.sh
# PURPOSE: Despliega la app en la VM GCP existente vía Docker + Artifact Registry.
# USAGE: bash scripts/deploy_to_vm.sh
# PREREQUISITES:
#   - gcloud CLI configurado con el proyecto correcto
#   - Artifact Registry configurado (us-central1-docker.pkg.dev)
#   - ANTHROPIC_API_KEY seteada en la VM (no en este script)
#   - Puerto 8501 abierto en firewall de GCP
# AI MAINTENANCE NOTES: Este script no crea infraestructura nueva.
#   Solo construye la imagen, la sube a Artifact Registry y reinicia el contenedor.
#   Si el proceso de build falla, la versión anterior sigue corriendo.

set -e  # salir si cualquier comando falla

# ── Configuration (override via env vars) ─────────────────────────────
VM_NAME="${VM_NAME:-rappi-ai-v2}"
VM_ZONE="${VM_ZONE:-us-central1-b}"
IMAGE_REGISTRY="${IMAGE_REGISTRY:-us-central1-docker.pkg.dev/rappi-ai-assessment/rappi-repo}"
IMAGE_NAME="rappi-ai-bot"
CONTAINER_NAME="${CONTAINER_NAME:-rappi-app}"
PORT="${PORT:-8501}"

FULL_IMAGE="${IMAGE_REGISTRY}/${IMAGE_NAME}:latest"

echo "=== Verificando prerequisitos ==="

# Verificar que ANTHROPIC_API_KEY existe en la VM antes de continuar
echo y | gcloud compute ssh "$VM_NAME" --zone="$VM_ZONE" \
  --command='test -n "$ANTHROPIC_API_KEY" && echo "API key OK" || (echo "ANTHROPIC_API_KEY no seteada en la VM. Abortando." && exit 1)'

echo ""
echo "=== Construyendo imagen Docker localmente ==="
docker build -t "${IMAGE_NAME}:latest" .

echo ""
echo "=== Subiendo imagen a Artifact Registry ==="
docker tag "${IMAGE_NAME}:latest" "$FULL_IMAGE"
docker push "$FULL_IMAGE"

echo ""
echo "=== Desplegando en VM ==="
echo y | gcloud compute ssh "$VM_NAME" --zone="$VM_ZONE" --command="\
  sudo docker pull ${FULL_IMAGE} && \
  sudo docker stop ${CONTAINER_NAME} 2>/dev/null || true && \
  sudo docker rm ${CONTAINER_NAME} 2>/dev/null || true && \
  sudo docker run -d \
    --name ${CONTAINER_NAME} \
    --restart unless-stopped \
    -p ${PORT}:8501 \
    -e ANTHROPIC_API_KEY=\$ANTHROPIC_API_KEY \
    -v /home/jlzdz/rappiai-firestore-key.json:/app/rappiai-firestore-key.json:ro \
    -v /home/jlzdz/screenshots:/app/screenshots:ro \
    -e GOOGLE_APPLICATION_CREDENTIALS=/app/rappiai-firestore-key.json \
    ${FULL_IMAGE} && \
  sleep 5 && \
  sudo docker ps | grep ${CONTAINER_NAME} && echo 'Contenedor corriendo OK' \
    || echo 'El contenedor no está corriendo. Ver: sudo docker logs ${CONTAINER_NAME}'"

echo ""
echo "=== Deploy completado ==="
echo "App disponible en: http://\$(gcloud compute instances describe $VM_NAME --zone=$VM_ZONE --format='get(networkInterfaces[0].accessConfigs[0].natIP)'):${PORT}"
echo "Logs: echo y | gcloud compute ssh $VM_NAME --zone=$VM_ZONE --command='sudo docker logs -f $CONTAINER_NAME'"

# ── Copy docker-compose for multi-service deployment ──────────────────
echo ""
echo "=== Copying docker-compose.yml to VM ==="
VM_USER=$(whoami)
VM_IP=$(gcloud compute instances describe "$VM_NAME" --zone="$VM_ZONE" \
  --format='get(networkInterfaces[0].accessConfigs[0].natIP)' 2>/dev/null)
gcloud compute scp docker-compose.yml "$VM_NAME:/home/${VM_USER}/docker-compose.yml" \
  --zone="$VM_ZONE" --quiet
echo "docker-compose.yml copied to VM at /home/${VM_USER}/"
