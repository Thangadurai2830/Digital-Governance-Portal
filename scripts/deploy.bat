@echo off
REM Deployment script for Digital Governance Portal (Windows)
REM Usage: scripts\deploy.bat [environment]
REM Environments: dev, staging, production

setlocal enabledelayedexpansion

set ENVIRONMENT=%1
if "%ENVIRONMENT%"=="" set ENVIRONMENT=dev

set COMPOSE_FILE=

if "%ENVIRONMENT%"=="dev" (
    set COMPOSE_FILE=docker-compose.dev.yml
) else if "%ENVIRONMENT%"=="staging" (
    set COMPOSE_FILE=docker-compose.staging.yml
) else if "%ENVIRONMENT%"=="production" (
    set COMPOSE_FILE=docker-compose.prod.yml
) else (
    echo Invalid environment: %ENVIRONMENT%
    echo Usage: scripts\deploy.bat [dev^|staging^|production]
    exit /b 1
)

echo 🚀 Deploying to %ENVIRONMENT% environment...

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not running. Please start Docker and try again.
    exit /b 1
)

REM Pull latest changes
echo 📥 Pulling latest changes...
git pull origin main

REM Build images
echo 🔨 Building Docker images...
docker-compose -f %COMPOSE_FILE% build

REM Stop existing containers
echo 🛑 Stopping existing containers...
docker-compose -f %COMPOSE_FILE% down

REM Start containers
echo ▶️  Starting containers...
docker-compose -f %COMPOSE_FILE% up -d

REM Wait for services
echo ⏳ Waiting for services to start...
timeout /t 10 /nobreak >nul

REM Check status
echo 🏥 Checking service status...
docker-compose -f %COMPOSE_FILE% ps

echo ✅ Deployment to %ENVIRONMENT% completed!
echo 📊 View logs: docker-compose -f %COMPOSE_FILE% logs -f

endlocal
