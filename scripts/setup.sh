#!/bin/bash

# Development setup script for Digital Governance Portal

echo "🔧 Setting up Digital Governance Portal for development..."

# Check Node.js installation
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Setup frontend
echo "📦 Setting up frontend..."
cd frontend
npm install
cd ..

# Setup backend
echo "📦 Setting up backend..."
cd backend
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please update the .env file with your configuration"
fi
cd ..

# Initialize git hooks
echo "🪝 Setting up git hooks..."
npx husky install

echo ""
echo "✅ Setup completed successfully!"
echo ""
echo "📚 Next steps:"
echo "1. Update backend/.env with your configuration"
echo "2. Run 'cd frontend && npm start' to start the frontend"
echo "3. Run 'cd backend && npm run dev' to start the backend"
echo ""
echo "Or use Docker:"
echo "docker-compose up"

