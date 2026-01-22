@echo off
REM Development setup script for Digital Governance Portal (Windows)

echo Setting up Digital Governance Portal for development...

REM Check Node.js installation
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed. Please install Node.js 18 or higher.
    exit /b 1
)

echo Node.js version:
node -v

REM Install root dependencies
echo Installing root dependencies...
call npm install

REM Setup frontend
echo Setting up frontend...
cd frontend
call npm install
cd ..

REM Setup backend
echo Setting up backend...
cd backend
call npm install

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo Please update the .env file with your configuration
)
cd ..

REM Initialize git hooks
echo Setting up git hooks...
call npx husky install

echo.
echo Setup completed successfully!
echo.
echo Next steps:
echo 1. Update backend\.env with your configuration
echo 2. Run 'cd frontend && npm start' to start the frontend
echo 3. Run 'cd backend && npm run dev' to start the backend
echo.
echo Or use Docker:
echo docker-compose up

