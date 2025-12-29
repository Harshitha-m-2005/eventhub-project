# Event Platform - Git Setup Script
# Run this to initialize Git and prepare for GitHub

Write-Host "🚀 Event Platform - Git Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is installed
Write-Host "Checking for Git..." -ForegroundColor Yellow
$gitInstalled = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitInstalled) {
    Write-Host "❌ Git is not installed!" -ForegroundColor Red
    Write-Host "Please install Git from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit
}
Write-Host "✅ Git is installed" -ForegroundColor Green
Write-Host ""

# Initialize Git repository
Write-Host "Initializing Git repository..." -ForegroundColor Yellow
git init
Write-Host "✅ Git initialized" -ForegroundColor Green
Write-Host ""

# Add all files
Write-Host "Adding all files to Git..." -ForegroundColor Yellow
git add .
Write-Host "✅ Files added" -ForegroundColor Green
Write-Host ""

# Create initial commit
Write-Host "Creating initial commit..." -ForegroundColor Yellow
git commit -m "Initial commit - Event Platform with MERN stack"
Write-Host "✅ Initial commit created" -ForegroundColor Green
Write-Host ""

# Instructions for GitHub
Write-Host "================================" -ForegroundColor Cyan
Write-Host "📋 NEXT STEPS:" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Go to GitHub: https://github.com/new" -ForegroundColor White
Write-Host "2. Create a new repository named: event-platform" -ForegroundColor White
Write-Host "3. DO NOT initialize with README" -ForegroundColor Yellow
Write-Host "4. Copy your GitHub username" -ForegroundColor White
Write-Host ""
Write-Host "5. Run these commands (replace YOUR_USERNAME):" -ForegroundColor White
Write-Host ""
Write-Host "   git remote add origin https://github.com/vishwatejamanda/event-platform.git" -ForegroundColor Cyan
Write-Host "   git branch -M main" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "✅ Git setup complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📖 For full deployment guide, see: DEPLOYMENT_GUIDE.md" -ForegroundColor Yellow
