# Quick Setup Script for Windows PowerShell
# Run this after installing Node.js

Write-Host "🚀 Mini Event Platform - Quick Setup" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    $npmVersion = npm --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
    Write-Host "✅ npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
Write-Host ""

# Install backend dependencies
Write-Host "📦 Installing backend dependencies..." -ForegroundColor Cyan
Set-Location -Path "server"
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Backend dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install backend dependencies" -ForegroundColor Red
}

Write-Host ""

# Install frontend dependencies
Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Cyan
Set-Location -Path "..\client"
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Frontend dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install frontend dependencies" -ForegroundColor Red
}

Write-Host ""
Set-Location -Path ".."

# Check for .env files
Write-Host "Checking environment configuration..." -ForegroundColor Yellow

$serverEnvExists = Test-Path "server\.env"
$clientEnvExists = Test-Path "client\.env"

if (-not $serverEnvExists) {
    Write-Host "⚠️  Backend .env file not found!" -ForegroundColor Yellow
    Write-Host "   Creating from template..." -ForegroundColor Yellow
    Copy-Item "server\.env.example" "server\.env"
    Write-Host "   ✅ Created server\.env" -ForegroundColor Green
    Write-Host "   ⚠️  IMPORTANT: Edit server\.env with your credentials!" -ForegroundColor Red
    Write-Host "   See MY_CREDENTIALS.md for your MongoDB connection string" -ForegroundColor Yellow
} else {
    Write-Host "✅ Backend .env file exists" -ForegroundColor Green
}

if (-not $clientEnvExists) {
    Write-Host "⚠️  Frontend .env file not found!" -ForegroundColor Yellow
    Write-Host "   Creating from template..." -ForegroundColor Yellow
    Copy-Item "client\.env.example" "client\.env"
    Write-Host "   ✅ Created client\.env" -ForegroundColor Green
} else {
    Write-Host "✅ Frontend .env file exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Configure your environment variables:" -ForegroundColor White
Write-Host "   - Open MY_CREDENTIALS.md for your MongoDB connection string" -ForegroundColor Cyan
Write-Host "   - Edit server\.env with your MongoDB and Cloudinary credentials" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Start the backend server (in a new PowerShell window):" -ForegroundColor White
Write-Host "   cd server" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Start the frontend (in another PowerShell window):" -ForegroundColor White
Write-Host "   cd client" -ForegroundColor Cyan
Write-Host "   npm start" -ForegroundColor Cyan
Write-Host ""
Write-Host "4. Open your browser to: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Yellow
Write-Host "   - START_HERE.md - Getting started guide" -ForegroundColor Cyan
Write-Host "   - MY_CREDENTIALS.md - Your MongoDB credentials" -ForegroundColor Cyan
Write-Host "   - CHECKLIST.md - Complete setup checklist" -ForegroundColor Cyan
Write-Host "   - INSTALLATION.md - Detailed installation guide" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
