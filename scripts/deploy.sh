#!/bin/bash

# Deployment script for Digital Governance Portal
# Usage: ./scripts/deploy.sh [environment]
# Environments: dev, staging, production

set -e

ENVIRONMENT=${1:-dev}
COMPOSE_FILE=""

case $ENVIRONMENT in
  dev)
    COMPOSE_FILE="docker-compose.dev.yml"
    ;;
  staging)
    COMPOSE_FILE="docker-compose.staging.yml"
    ;;
  production)
    COMPOSE_FILE="docker-compose.prod.yml"
    ;;
  *)
    echo "Invalid environment: $ENVIRONMENT"
    echo "Usage: ./scripts/deploy.sh [dev|staging|production]"
    exit 1
    ;;
esac

echo "🚀 Deploying to $ENVIRONMENT environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
  echo "❌ Docker is not running. Please start Docker and try again."
  exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
  echo "❌ docker-compose is not installed. Please install docker-compose and try again."
  exit 1
fi

# Pull latest changes
echo "📥 Pulling latest changes..."
git pull origin main

# Build images
echo "🔨 Building Docker images..."
docker-compose -f $COMPOSE_FILE build

# Stop existing containers
echo "🛑 Stopping existing containers..."
docker-compose -f $COMPOSE_FILE down

# Start containers
echo "▶️  Starting containers..."
docker-compose -f $COMPOSE_FILE up -d

# Wait for services to be healthy
echo "⏳ Waiting for services to be healthy..."
sleep 10

# Check health
echo "🏥 Checking service health..."
docker-compose -f $COMPOSE_FILE ps

# Run health check
if [ "$ENVIRONMENT" != "dev" ]; then
  echo "🔍 Running health checks..."
  sleep 20
  
  if [ "$ENVIRONMENT" = "staging" ]; then
    HEALTH_URL="https://staging.example.gov.in/health"
  else
    HEALTH_URL="https://portal.example.gov.in/health"
  fi
  
  if curl -f $HEALTH_URL > /dev/null 2>&1; then
    echo "✅ Health check passed!"
  else
    echo "⚠️  Health check failed. Please check the logs."
    docker-compose -f $COMPOSE_FILE logs --tail=50
  fi
fi

echo "✅ Deployment to $ENVIRONMENT completed!"
echo "📊 View logs: docker-compose -f $COMPOSE_FILE logs -f"
