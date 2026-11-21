#!/usr/bin/env bash
# ========================================================
# TagSwap AI - One-Click Server Deployment Script
# Supports: Ubuntu 20.04/22.04/24.04, Debian 11/12, CentOS 7/8
# ========================================================

set -e

echo "=========================================="
echo "  🚀 Starting TagSwap AI Server Deployment"
echo "=========================================="

# 1. Check Root Privileges
if [ "$EUID" -ne 0 ]; then
  echo "[-] Please run as root (or use sudo)."
  exit 1
fi

# 2. Check and Install Docker if not present
if ! command -v docker &> /dev/null; then
    echo "[*] Docker not found. Installing Docker CE..."
    curl -fsSL https://get.docker.com | bash -s docker
    systemctl start docker
    systemctl enable docker
    echo "[+] Docker installed successfully."
fi

# 3. Check and Install Docker Compose
if ! command -v docker-compose &> /dev/null; then
    echo "[*] Installing docker-compose..."
    curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    chmod +x /usr/local/bin/docker-compose
    echo "[+] docker-compose installed."
fi

# 4. Create Persistent AI Config if not existing
if [ ! -f "backend/ai_config.json" ]; then
    mkdir -p backend
    echo '{
  "provider": "custom",
  "customApiUrl": "https://api.openai.com/v1",
  "customApiKey": "",
  "customModel": "gpt-4o",
  "inpaintRadius": 3,
  "textureFidelity": 100,
  "pureWhite": true
}' > backend/ai_config.json
    echo "[+] Initialized backend/ai_config.json."
fi

# 5. Build and Launch TagSwap Container
echo "[*] Building and starting TagSwap AI container..."
docker-compose down || true
docker-compose up --build -d

echo "=========================================="
echo "  ✅ TagSwap AI Deployment Complete!"
echo "  🌐 Web Interface: http://<YOUR_SERVER_IP>:3000"
echo "  🧠 AI Model API:  http://<YOUR_SERVER_IP>:8000"
echo "=========================================="
