@echo off
REM Smart Campus Connect - Database Setup Script
REM This script creates the MySQL database and tables

ECHO.
ECHO ╔═══════════════════════════════════════════╗
ECHO ║  Smart Campus Connect - Database Setup    ║
ECHO ║  College: Dronacharya Group               ║
ECHO ╚═══════════════════════════════════════════╝
ECHO.

ECHO Checking if MySQL is installed...
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    ECHO ❌ MySQL is not installed or not in PATH
    ECHO.
    ECHO Please install MySQL first: https://dev.mysql.com/downloads/mysql/
    PAUSE
    EXIT /B 1
)

ECHO ✅ MySQL found!
ECHO.
ECHO 📝 Creating database...
ECHO.

REM Run the SQL file
mysql -u root -p < "%~dp0\src\config\database.sql"

if %errorlevel% equ 0 (
    ECHO.
    ECHO ✅ Database created successfully!
    ECHO.
    ECHO ℹ️  Update your .env file with MySQL password if needed
    ECHO.
    ECHO Now run: npm run dev
    ECHO.
) else (
    ECHO.
    ECHO ❌ Database creation failed
    ECHO.
    ECHO Check your MySQL connection and password
    ECHO.
)

PAUSE
