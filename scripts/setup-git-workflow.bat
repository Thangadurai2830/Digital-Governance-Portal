@echo off
REM Setup Git Workflow Script (Windows)

echo 🔧 Setting up Git Workflow...
echo.

REM Create develop branch if it doesn't exist
git show-ref --verify --quiet refs/heads/develop
if errorlevel 1 (
    echo Creating develop branch...
    git checkout -b develop
    git push -u origin develop
    git checkout main
)

echo.
echo ✅ Git workflow setup complete!
echo.
echo Branch structure:
echo   main (protected) - Production code
echo   develop - Development branch
echo   feature/* - Feature branches
echo   bugfix/* - Bug fix branches
echo   release/* - Release branches

pause

