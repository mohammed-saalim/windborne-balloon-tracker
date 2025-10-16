# GitHub Deployment Script for WindBorne Balloon Constellation
# This script helps you deploy to GitHub Pages

Write-Host "🎈 WindBorne Balloon Constellation - GitHub Deployment" -ForegroundColor Cyan
Write-Host ""

# Get GitHub username
$username = Read-Host "Enter your GitHub username"

if ([string]::IsNullOrWhiteSpace($username)) {
    Write-Host "Error: GitHub username is required" -ForegroundColor Red
    exit 1
}

# Repository name
$repoName = "windborne-balloon-constellation"

Write-Host ""
Write-Host "📦 Repository will be created as: $username/$repoName" -ForegroundColor Green
Write-Host ""
Write-Host "Please create this repository on GitHub first:" -ForegroundColor Yellow
Write-Host "  1. Go to: https://github.com/new" -ForegroundColor Yellow
Write-Host "  2. Repository name: $repoName" -ForegroundColor Yellow
Write-Host "  3. Keep it PUBLIC (required for free GitHub Pages)" -ForegroundColor Yellow
Write-Host "  4. DO NOT initialize with README" -ForegroundColor Yellow
Write-Host "  5. Click 'Create repository'" -ForegroundColor Yellow
Write-Host ""

$ready = Read-Host "Have you created the repository? (yes/no)"

if ($ready -ne "yes") {
    Write-Host "Please create the repository first, then run this script again." -ForegroundColor Yellow
    exit 0
}

# Add remote
Write-Host ""
Write-Host "Adding GitHub remote..." -ForegroundColor Cyan
git remote remove origin 2>$null
git remote add origin "https://github.com/$username/$repoName.git"

# Rename branch to main
Write-Host "Setting branch to main..." -ForegroundColor Cyan
git branch -M main

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "  1. Go to: https://github.com/$username/$repoName/settings/pages" -ForegroundColor White
    Write-Host "  2. Under 'Source', select 'main' branch" -ForegroundColor White
    Write-Host "  3. Click 'Save'" -ForegroundColor White
    Write-Host "  4. Wait 1-2 minutes" -ForegroundColor White
    Write-Host ""
    Write-Host "Your site will be live at:" -ForegroundColor Green
    Write-Host "  https://$username.github.io/$repoName/" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Use this URL in your WindBorne application submission!" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "❌ Error pushing to GitHub" -ForegroundColor Red
    Write-Host "Make sure you've created the repository and have proper access." -ForegroundColor Yellow
}

