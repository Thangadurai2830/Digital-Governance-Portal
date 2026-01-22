#!/bin/bash

# Setup Git Workflow Script
# This script sets up the recommended Git workflow for the project

echo "🔧 Setting up Git Workflow..."
echo ""

# Create develop branch if it doesn't exist
if ! git show-ref --verify --quiet refs/heads/develop; then
    echo "Creating develop branch..."
    git checkout -b develop
    git push -u origin develop
    git checkout main
fi

# Create release branch template
echo "Creating release branch template..."
git checkout -b release/v1.0.0 2>/dev/null || echo "Release branch may already exist"
git checkout develop 2>/dev/null || git checkout main

echo ""
echo "✅ Git workflow setup complete!"
echo ""
echo "Branch structure:"
echo "  main (protected) - Production code"
echo "  develop - Development branch"
echo "  feature/* - Feature branches"
echo "  bugfix/* - Bug fix branches"
echo "  release/* - Release branches"
echo ""
echo "Workflow:"
echo "  1. Create feature branch from develop: git checkout -b feature/my-feature develop"
echo "  2. Work on feature and commit"
echo "  3. Push and create PR to develop"
echo "  4. After merge, create release branch from develop"
echo "  5. Merge release to main for production"

