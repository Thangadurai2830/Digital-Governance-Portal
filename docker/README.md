# Docker Configuration

This directory contains Docker-related configuration files for the Digital Governance Portal.

## Files

- `../docker-compose.yml` - Main Docker Compose configuration
- `../frontend/Dockerfile` - Frontend container definition
- `../backend/Dockerfile` - Backend container definition

## Usage

### Development Environment

Start all services:

```bash
docker-compose up
```

Start services in detached mode:

```bash
docker-compose up -d
```

Stop all services:

```bash
docker-compose down
```

Rebuild containers:

```bash
docker-compose up --build
```

### Individual Services

Start only frontend:

```bash
docker-compose up frontend
```

Start only backend:

```bash
docker-compose up backend
```

## Service Ports

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

## Environment Variables

Make sure to create a `.env` file in the backend directory based on `.env.example` before running Docker Compose.

## Networks

All services are connected through the `app-network` bridge network, allowing inter-service communication.

## Volumes

Node modules are mounted as volumes to improve performance and prevent conflicts between host and container dependencies.

