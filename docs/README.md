# Documentation

Comprehensive documentation for the Digital Governance Portal project.

## Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Setup Guide](#setup-guide)
- [Development Guide](#development-guide)
- [Deployment Guide](#deployment-guide)
- [API Documentation](#api-documentation)

## Project Overview

The Digital Governance Portal is designed to streamline government processes by:

1. **Reducing Physical Interface**: Minimizing the need for physical presence, measurements, inspections, and document submissions
2. **Single Information Submission**: Eliminating redundant data entry across multiple government departments
3. **Digital Workflows**: Automating permission, license, and registration processes

## Architecture

### System Components

```
┌─────────────────┐
│   Frontend      │  React.js + TypeScript
│   (Port 3000)   │  Modern UI/UX
└────────┬────────┘
         │
         │ REST API
         │
┌────────▼────────┐
│   Backend       │  Express.js + TypeScript
│   (Port 5000)   │  Business Logic
└────────┬────────┘
         │
         │
┌────────▼────────┐
│   Database      │  (To be implemented)
│                 │
└─────────────────┘
```

### Technology Stack

**Frontend:**
- React.js 18
- TypeScript
- Modern CSS/UI Framework (TBD)
- State Management (TBD)

**Backend:**
- Node.js
- Express.js
- TypeScript
- RESTful API

**DevOps:**
- Docker & Docker Compose
- ESLint & Prettier
- Husky (Git Hooks)
- CI/CD (TBD)

## Setup Guide

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Git
- Docker (optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd digital-governance-portal
```

2. Install root dependencies:
```bash
npm install
```

3. Setup Frontend:
```bash
cd frontend
npm install
```

4. Setup Backend:
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
```

## Development Guide

### Running Locally

**Frontend:**
```bash
cd frontend
npm start
```
Access at: http://localhost:3000

**Backend:**
```bash
cd backend
npm run dev
```
Access at: http://localhost:5000

### Running with Docker

**Development:**
```bash
docker-compose up
```

**Production:**
```bash
docker-compose -f docker-compose.prod.yml up
```

### Code Quality

**Linting:**
```bash
npm run lint
npm run lint:fix
```

**Formatting:**
```bash
npm run format
npm run format:check
```

### Git Hooks

Pre-commit hooks are configured to automatically:
- Run ESLint on staged files
- Format code with Prettier
- Check TypeScript compilation

## Deployment Guide

### Docker Deployment

1. Build production images:
```bash
docker-compose -f docker-compose.prod.yml build
```

2. Start services:
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Deployment

**Frontend:**
```bash
cd frontend
npm run build
# Deploy the build/ directory to your web server
```

**Backend:**
```bash
cd backend
npm run build
npm start
```

## API Documentation

API documentation will be added as endpoints are developed.

### Base URL
- Development: http://localhost:5000
- Production: TBD

### Authentication
TBD

### Endpoints
TBD

## Contributing

### Branching Strategy
- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches

### Pull Request Process
1. Create a feature branch
2. Make your changes
3. Ensure all tests pass
4. Submit a pull request to `develop`

## License

TBD

