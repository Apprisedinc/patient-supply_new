# Build the app for production (run this before uploading to your Node instance)
# Usage: .\build-for-deploy.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "=== Building Apprised Marketing for production ===" -ForegroundColor Cyan
Write-Host ""

# 1. Install deps if needed
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

# 2. Build Next.js (output goes to .next/)
Write-Host "Running production build (this may take 1-3 min)..." -ForegroundColor Yellow
$env:NODE_OPTIONS = "--openssl-legacy-provider"
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=== Build complete ===" -ForegroundColor Green
Write-Host "Next: Run .\deploy-to-node.ps1 to upload and start on your server (edit the script to set SERVER, KEY, REMOTE_DIR)." -ForegroundColor Gray
Write-Host "Or upload these manually: .next, server-production.js, package.json, package-lock.json, next.config.js, uploads, images, public, vendor, ecosystem.config.js, .env" -ForegroundColor Gray
