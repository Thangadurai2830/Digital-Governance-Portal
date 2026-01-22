# Backend - Digital Governance Portal

Express.js API with TypeScript for the Digital Governance Portal.

## Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Data models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript type definitions
│   └── index.ts         # Application entry point
├── dist/                # Compiled JavaScript (generated)
├── package.json
└── tsconfig.json
```

## Setup

1. Copy `.env.example` to `.env` and configure your environment variables:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
npm install
```

3. Make sure MongoDB is running (local or Atlas):

```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

4. The database connection will be established automatically when the server starts.

## Available Scripts

- `npm run dev` - Starts the development server with hot reload
- `npm run build` - Compiles TypeScript to JavaScript
- `npm start` - Runs the production server
- `npm test` - Runs the test suite

## Database Models

The backend uses MongoDB with Mongoose. Four main models are implemented:

1. **User** - Citizen/user information with verified documents and permissions
2. **Application** - License/permit/registration applications with workflow tracking
3. **Document** - Uploaded and verified documents
4. **Service** - Available government services with requirements and workflows

See [src/models/README.md](src/models/README.md) for detailed documentation.

## API Endpoints

Documentation will be added as endpoints are developed.

## Environment Variables

See `.env.example` for all available configuration options.

## Getting Started

```bash
cd backend
npm install
npm run dev
```

The API will be available at [http://localhost:5000](http://localhost:5000).

