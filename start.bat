@echo off
REM Smart Campus Connect - Backend Quick Start Script
REM For Windows

echo.
echo ╔═══════════════════════════════════════════╗
echo ║  Smart Campus Connect - Quick Start       ║
echo ║  College: Dronacharya Group               ║
echo ╚═══════════════════════════════════════════╝
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo ⏳ Installing dependencies...
    call npm install
    echo ✅ Dependencies installed!
) else (
    echo ✅ Dependencies already installed
)

echo.
echo ⚠️  IMPORTANT BEFORE STARTING:
echo.
echo 1. Make sure MySQL is running
echo 2. Update .env file with your MySQL password
echo 3. Database should be created (check README.md)
echo.

echo Starting server in development mode...
echo Server will run on: http://localhost:5000
echo.

timeout /t 3 /nobreak

npm run dev
