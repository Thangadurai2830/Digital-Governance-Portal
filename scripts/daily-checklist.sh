#!/bin/bash

# Daily Development Checklist Script
# Run this script every morning before starting work

echo "📋 Daily Development Checklist"
echo "================================"
echo ""

# Check if we're in the project root
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root"
    exit 1
fi

echo "1. 🔄 Pulling latest changes..."
git fetch origin
git status

echo ""
echo "2. 🧪 Running tests..."
cd backend && npm test -- --watchAll=false --passWithNoTests
BACKEND_TEST_EXIT=$?
cd ..

cd frontend && npm test -- --watchAll=false --passWithNoTests
FRONTEND_TEST_EXIT=$?
cd ..

if [ $BACKEND_TEST_EXIT -ne 0 ] || [ $FRONTEND_TEST_EXIT -ne 0 ]; then
    echo "⚠️  Warning: Some tests failed. Please fix before continuing."
else
    echo "✅ All tests passing"
fi

echo ""
echo "3. 🔍 Checking for linting errors..."
cd backend && npm run lint
BACKEND_LINT_EXIT=$?
cd ..

cd frontend && npm run lint
FRONTEND_LINT_EXIT=$?
cd ..

if [ $BACKEND_LINT_EXIT -ne 0 ] || [ $FRONTEND_LINT_EXIT -ne 0 ]; then
    echo "⚠️  Warning: Linting errors found. Please fix before committing."
else
    echo "✅ No linting errors"
fi

echo ""
echo "4. 📦 Checking dependencies..."
cd backend && npm outdated
cd ..
cd frontend && npm outdated
cd ..

echo ""
echo "5. 🔒 Security check..."
cd backend && npm audit --audit-level=moderate
cd ..
cd frontend && npm audit --audit-level=moderate
cd ..

echo ""
echo "✅ Daily checklist complete!"
echo ""
echo "Next steps:"
echo "- Review any failing tests"
echo "- Fix linting errors"
echo "- Update dependencies if needed"
echo "- Start working on assigned feature"

