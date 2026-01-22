# Scripts Directory

Utility scripts for the Digital Governance Portal project.

## Available Scripts

### Setup Scripts

#### `setup.sh` (Linux/Mac) / `setup.bat` (Windows)

Initial project setup script that:
- Checks Node.js installation
- Installs all dependencies (root, frontend, backend)
- Creates `.env` file from template
- Initializes git hooks

**Usage:**
```bash
# Linux/Mac
./scripts/setup.sh

# Windows
scripts\setup.bat
```

### Deployment Scripts

#### `deploy.sh` (Linux/Mac) / `deploy.bat` (Windows)

Production deployment script that:
- Validates environment configuration
- Builds frontend and backend
- Runs tests (when implemented)
- Builds Docker images
- Starts production services

**Usage:**
```bash
# Linux/Mac
./scripts/deploy.sh

# Windows
scripts\deploy.bat
```

## Creating New Scripts

When adding new scripts:

1. Create both `.sh` and `.bat` versions for cross-platform compatibility
2. Add appropriate error handling
3. Include clear console output
4. Document the script in this README
5. Make shell scripts executable: `chmod +x script-name.sh`

## Script Naming Convention

- Use lowercase with hyphens: `script-name.sh`
- Be descriptive: `backup-database.sh` not `backup.sh`
- Include platform extension: `.sh` for Unix, `.bat` for Windows

## Common Script Templates

### Bash Script Template

```bash
#!/bin/bash

# Script description
# Usage: ./script-name.sh

set -e  # Exit on error

echo "Starting script..."

# Your code here

echo "Script completed successfully!"
```

### Batch Script Template

```batch
@echo off
REM Script description
REM Usage: script-name.bat

echo Starting script...

REM Your code here

if %errorlevel% neq 0 (
    echo Script failed
    exit /b 1
)

echo Script completed successfully!
```

## Notes

- Always test scripts on both platforms before committing
- Use relative paths when possible
- Handle errors gracefully
- Provide clear user feedback

