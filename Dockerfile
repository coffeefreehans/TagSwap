# Multi-stage production container for TagSwap AI (Next.js + Python AI Engine)
FROM node:20-bookworm-slim AS base

# Install Python 3.10 and system image processing libraries
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    python3-pip \
    python3-dev \
    build-essential \
    libgl1 \
    libglib2.0-0 \
    curl \
    fonts-noto-cjk \
    fonts-dejavu-core \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# 1. Install Node Dependencies
COPY package.json package-lock.json ./
RUN npm install

# 2. Install Python AI Dependencies
COPY backend/requirements.txt ./backend/
RUN pip3 install --no-cache-dir --break-system-packages -r backend/requirements.txt

# 3. Copy Source Code & Build Next.js
COPY . .
RUN npm run build

# Expose Web Port
EXPOSE 3000
EXPOSE 8000

ENV NODE_ENV=production
ENV PORT=3000
ENV AI_PORT=8000

# Entrypoint script to run both Next.js & Python FastAPI backend
CMD ["sh", "-c", "python3 backend/server.py & npm run start -- -p 3000"]
