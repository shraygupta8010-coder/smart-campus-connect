# Smart Campus Connect Database Setup Script for PowerShell
# Usage: From the backend folder, run: .\setup-database.ps1

$MySQLPath = "C:\Program Files\MySQL\MySQL Workbench 8.0 CE\mysql.exe"
$SQLFile = ".\setup.sql"
$DBUser = "root"
$DBHost = "localhost"

# Check if MySQL executable exists
if (-not (Test-Path $MySQLPath)) {
    Write-Host "ERROR: MySQL executable not found at $MySQLPath" -ForegroundColor Red
    Write-Host "Please ensure MySQL is installed or update the MySQLPath in this script" -ForegroundColor Yellow
    exit 1
}

# Check if SQL file exists
if (-not (Test-Path $SQLFile)) {
    Write-Host "ERROR: SQL file not found at $SQLFile" -ForegroundColor Red
    exit 1
}

Write-Host "Smart Campus Connect - Database Setup" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Get password
$Password = Read-Host -Prompt "Enter MySQL root password" -AsSecureString
$PlainPassword = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToCoTaskMemUnicode($Password))

# Read SQL file
$SQLContent = Get-Content -Path $SQLFile -Raw

# Execute SQL
Write-Host "Running database setup..." -ForegroundColor Yellow
$SQLContent | & $MySQLPath -h $DBHost -u $DBUser -p$PlainPassword

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Database setup completed successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. Update .env file with your MySQL password"
    Write-Host "2. Run: npm run dev"
    Write-Host "3. Test the API using API_TESTING.md"
} else {
    Write-Host "❌ Database setup failed with error code: $LASTEXITCODE" -ForegroundColor Red
    Write-Host "Please check your MySQL credentials and try again" -ForegroundColor Yellow
}
