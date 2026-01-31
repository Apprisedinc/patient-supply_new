# Deploy to Node instance - build, upload, and restart on server
# Configured for: .pem in Downloads, server 18.216.124.183
# Just run: .\deploy-to-node.ps1

$KEY = "$env:USERPROFILE\Downloads\apprised_new_site.pem"
$SERVER = "ubuntu@18.216.124.183"
$REMOTE_DIR = "~/apprised-marketing"

$ErrorActionPreference = "Stop"
$projectRoot = $PSScriptRoot
Set-Location $projectRoot

if (-not (Test-Path $KEY)) {
    Write-Host "PEM key not found: $KEY" -ForegroundColor Red
    Write-Host "Put apprised_new_site.pem in your Downloads folder, or edit \$KEY in this script." -ForegroundColor Yellow
    exit 1
}

Write-Host "=== Deploy Apprised Marketing to 18.216.124.183 ===" -ForegroundColor Cyan
Write-Host "Key: $KEY" -ForegroundColor Gray
Write-Host ""

# 1. Build locally
Write-Host "Step 1: Building locally..." -ForegroundColor Yellow
$env:NODE_OPTIONS = "--openssl-legacy-provider"
npm run build 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed. Run .\build-for-deploy.ps1 first." -ForegroundColor Red
    exit 1
}

# 2. Upload files (everything needed to run; server will run npm install)
$scpArgs = @("-i", $KEY, "-o", "StrictHostKeyChecking=no")
$files = @(
    ".next",
    "server-production.js",
    "package.json",
    "package-lock.json",
    "next.config.js",
    "uploads",
    "images",
    "public",
    "vendor",
    "ecosystem.config.js"
)

Write-Host "Step 2: Uploading to $SERVER : $REMOTE_DIR ..." -ForegroundColor Yellow
foreach ($item in $files) {
    if (Test-Path $item) {
        scp @scpArgs -r $item "${SERVER}:${REMOTE_DIR}/"
        if ($LASTEXITCODE -ne 0) { Write-Host "Upload failed for $item" -ForegroundColor Red; exit 1 }
    } else {
        Write-Host "Skipping $item (not found)" -ForegroundColor Gray
    }
}
if (Test-Path ".env") {
    scp @scpArgs ".env" "${SERVER}:${REMOTE_DIR}/"
}

# 3. On server: npm install (production) and PM2 restart
Write-Host "Step 3: On server - npm install and PM2 restart..." -ForegroundColor Yellow
$remoteCmd = "cd $REMOTE_DIR && npm install --production --legacy-peer-deps 2>/dev/null || npm install --production; mkdir -p logs; pm2 delete apprised-marketing 2>/dev/null; NODE_ENV=production PORT=3000 pm2 start ecosystem.config.js --update-env; pm2 save"
ssh -i $KEY -o StrictHostKeyChecking=no $SERVER $remoteCmd

if ($LASTEXITCODE -ne 0) {
    Write-Host "SSH/PM2 step had issues. You can run on server manually:" -ForegroundColor Yellow
    Write-Host "  cd $REMOTE_DIR && npm install --production && pm2 start ecosystem.config.js && pm2 save" -ForegroundColor Gray
    exit 1
}

Write-Host ""
Write-Host "=== Deploy complete ===" -ForegroundColor Green
Write-Host "App should be running on the server (port 3000). Put nginx in front for port 80/443 and SSL." -ForegroundColor Gray
