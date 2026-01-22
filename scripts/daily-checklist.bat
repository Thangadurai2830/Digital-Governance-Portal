@echo off
REM Daily Development Checklist Script (Windows)
REM Run this script every morning before starting work

echo 📋 Daily Development Checklist
echo ================================
echo.

REM Check if we're in the project root
if not exist "package.json" (
    echo ❌ Error: Please run this script from the project root
    exit /b 1
)

echo 1. 🔄 Pulling latest changes...
git fetch origin
git status

echo.
echo 2. 🧪 Running tests...
cd backend
call npm test -- --watchAll=false --passWithNoTests
if errorlevel 1 (
    echo ⚠️  Warning: Backend tests failed
) else (
    echo ✅ Backend tests passing
)
cd ..

cd frontend
call npm test -- --watchAll=false --passWithNoTests
if errorlevel 1 (
    echo ⚠️  Warning: Frontend tests failed
) else (
    echo ✅ Frontend tests passing
)
cd ..

echo.
echo 3. 🔍 Checking for linting errors...
cd backend
call npm run lint
if errorlevel 1 (
    echo ⚠️  Warning: Backend linting errors found
) else (
    echo ✅ Backend linting OK
)
cd ..

cd frontend
call npm run lint
if errorlevel 1 (
    echo ⚠️  Warning: Frontend linting errors found
) else (
    echo ✅ Frontend linting OK
)
cd ..

echo.
echo 4. 📦 Checking dependencies...
cd backend
call npm outdated
cd ..
cd frontend
call npm outdated
cd ..

echo.
echo 5. 🔒 Security check...
cd backend
call npm audit --audit-level=moderate
cd ..
cd frontend
call npm audit --audit-level=moderate
cd ..

echo.
echo ✅ Daily checklist complete!
echo.
echo Next steps:
echo - Review any failing tests
echo - Fix linting errors
echo - Update dependencies if needed
echo - Start working on assigned feature

pause

