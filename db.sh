#!/bin/sh
# ----------------------------
# Loft Database + Redis Stack Launcher
# ----------------------------

# --- Configurable variables ---
NETWORK=loft_network
REDIS_CONTAINER=redis-stack
APP_CONTAINER=loft_database

# Ports
APP_PORT=5001
REDIS_PORT=6379
REDIS_UI_PORT=8001

# --- Stop and remove old containers ---
docker stop $APP_CONTAINER 2>/dev/null || true
docker rm $APP_CONTAINER 2>/dev/null || true
docker stop $REDIS_CONTAINER 2>/dev/null || true
docker rm $REDIS_CONTAINER 2>/dev/null || true

# --- Create Docker network if missing ---
docker network inspect $NETWORK >/dev/null 2>&1 || docker network create $NETWORK

# --- Pull latest images ---
docker pull redis/redis-stack:latest
docker pull frostedson/loft_database:latest

# --- Run Redis container with RediSearch ---
docker run -d \
  --name $REDIS_CONTAINER \
  --network $NETWORK \
  -p $REDIS_PORT:6379 \
  -p $REDIS_UI_PORT:8001 \
  -v $(pwd)/redis-data/data:/data \
  -v $(pwd)/redis-data/redis.conf:/redis-stack.conf \
  redis/redis-stack:latest

# --- Wait until Redis is ready ---
echo "⏳ Waiting for Redis to start..."
until docker exec $REDIS_CONTAINER redis-cli ping >/dev/null 2>&1; do
  sleep 1
done
echo "✅ Redis is ready."

# --- Run Rust app container ---
docker run -d \
  --name $APP_CONTAINER \
  --network $NETWORK \
  -p $APP_PORT:5001 \
  -e REDIS_URL=redis://$REDIS_CONTAINER:6379 \
  frostedson/loft_database:latest

echo "✅ Rust app and Redis Stack are running!"
echo "App port: $APP_PORT"
echo "Redis port: $REDIS_PORT"
echo "RedisInsight UI: $REDIS_UI_PORT"
