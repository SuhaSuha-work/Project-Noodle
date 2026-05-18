#!/bin/bash

echo "==============================================="
echo " 🍜 Noodles – RUN (Tester mode)"
echo "==============================================="

# ------------------------------------------------------------
# CHECK docker-compose.yml
# ------------------------------------------------------------
if [ ! -f "docker-compose.yml" ]; then
  echo "❌ ERROR: docker-compose.yml not found in current folder!"
  exit 1
fi

# ------------------------------------------------------------
# STOP & REMOVE OLD CONTAINERS + VOLUMES
# ------------------------------------------------------------
echo "🛑 Stopping and removing containers + volumes..."

docker compose down -v --remove-orphans 2>/dev/null || true

# ------------------------------------------------------------
# STOP & REMOVE OLD CONTAINERS (fallback)
# ------------------------------------------------------------
echo "🛑 Stopping old containers..."
docker ps -a | grep "noodle" | awk '{print $1}' | xargs -r docker stop

echo "🗑 Removing old containers..."
docker ps -a | grep "noodle" | awk '{print $1}' | xargs -r docker rm

# ------------------------------------------------------------
# REMOVE OLD IMAGES (avoid cache)
# ------------------------------------------------------------
echo "♻ Removing cached images..."
docker rmi -f mvpstudionz/noodle_ui:latest 2>/dev/null
docker rmi -f mvpstudionz/noodle_api:latest 2>/dev/null

# ------------------------------------------------------------
# PULL LATEST IMAGES
# ------------------------------------------------------------
echo "📥 Pulling latest images from Docker Hub..."
docker pull mvpstudionz/noodle_ui:latest
docker pull mvpstudionz/noodle_api:latest

# ------------------------------------------------------------
# START SERVICES
# ------------------------------------------------------------
echo "🚀 Starting services with docker-compose..."
docker compose up -d

sleep 3

# ------------------------------------------------------------
# CHECK STATUS
# ------------------------------------------------------------
echo "🔍 Running containers:"
docker ps | grep noodle

echo "==============================================="
echo " ✅ DONE!"
echo " UI  → http://localhost:3000"
echo "==============================================="