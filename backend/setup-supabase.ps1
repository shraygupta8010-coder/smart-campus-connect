# Supabase Configuration Setup for Windows PowerShell
# Run this script to configure your Supabase connection interactively

Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  Smart Campus Connect - Supabase Setup                 ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

Write-Host "Before continuing, you need to:" -ForegroundColor Yellow
Write-Host "1. Go to https://supabase.com and sign up (FREE)" -ForegroundColor White
Write-Host "2. Create a new project" -ForegroundColor White
Write-Host "3. Go to Settings → API to get your credentials" -ForegroundColor White
Write-Host ""

Write-Host "Your credentials will look like:" -ForegroundColor Yellow
Write-Host "  Project URL: https://xxxxxxxxxxxxx.supabase.co" -ForegroundColor Gray
Write-Host "  Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." -ForegroundColor Gray
Write-Host ""

# Read credentials from user
$SUPABASE_URL = Read-Host "📌 Enter your Supabase Project URL (https://xxxxx.supabase.co)"
$SUPABASE_ANON_KEY = Read-Host "📌 Enter your Supabase Anon Key"
$SUPABASE_SERVICE_ROLE_KEY = Read-Host "📌 Enter your Service Role Key (press Enter to skip)"

Write-Host ""
Write-Host "Updating .env file..." -ForegroundColor Yellow

# Create .env content
$envContent = @"
# Supabase Configuration
SUPABASE_URL=$SUPABASE_URL
SUPABASE_ANON_KEY=$SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=$SUPABASE_SERVICE_ROLE_KEY

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production_12345
JWT_EXPIRE=7d

# Cloudinary Configuration (Optional for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
"@

# Write to .env file
Set-Content -Path ".\.env" -Value $envContent -Encoding UTF8

Write-Host "✅ .env file updated successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Open Supabase Dashboard" -ForegroundColor White
Write-Host "2. Go to SQL Editor → New Query" -ForegroundColor White
Write-Host "3. Copy contents of src/config/database.sql" -ForegroundColor White
Write-Host "4. Paste into SQL Editor and click Run" -ForegroundColor White
Write-Host "5. Then run: npm run dev" -ForegroundColor White
Write-Host ""

# Verify credentials
if ([string]::IsNullOrWhiteSpace($SUPABASE_URL) -or [string]::IsNullOrWhiteSpace($SUPABASE_ANON_KEY)) {
    Write-Host "⚠️  Warning: You must provide both URL and Anon Key!" -ForegroundColor Red
    Write-Host "Please run this script again with valid credentials." -ForegroundColor Red
    exit 1
}

Write-Host "Ready to go! 🚀" -ForegroundColor Green
