# Make Live: MEAN stack -> apprisedmarketing.com (18.226.186.240)
# Single source of truth - see MAKE_LIVE.md
# Run: .\deploy-local-to-server.ps1

$KEY = "c:\Users\Hudson\Downloads\apprised_new_site.pem"
$SERVER = "bitnami@18.226.186.240"
$REMOTE_DIR = "~/apprised-marketing"

Write-Host "=== Make Live (MEAN) -> apprisedmarketing.com (18.226.186.240) ===" -ForegroundColor Cyan
Write-Host ""

# 1. Build Angular only if client is already built (skip npm install to avoid disk space issues)
if (Test-Path "client\angular.json") {
    if (Test-Path "client\node_modules\@angular\cli") {
        Write-Host "1. Building Angular (client)..." -ForegroundColor Yellow
        Push-Location client
        npx ng build --configuration=production 2>$null; if ($LASTEXITCODE -ne 0) { npx ng build 2>$null }
        Pop-Location
        if ($LASTEXITCODE -ne 0) { Write-Host "Angular build failed - deploying API only." -ForegroundColor Yellow }
    } else {
        Write-Host "1. Client deps not installed (run 'cd client && npm install' first) - deploying API only." -ForegroundColor Gray
    }
} else {
    Write-Host "1. No client/angular.json - deploying API only." -ForegroundColor Gray
}

# 2. Upload MEAN app: server + client dist + uploads + images + .env
Write-Host "`n2. Uploading MEAN app to server (server/ + client/dist + uploads + images + .env)..." -ForegroundColor Yellow
scp -i $KEY -o StrictHostKeyChecking=no -r "server" "${SERVER}:${REMOTE_DIR}/"
if ($LASTEXITCODE -ne 0) { Write-Host "Upload server/ failed!" -ForegroundColor Red; exit 1 }
if (Test-Path "client\dist") {
    scp -i $KEY -o StrictHostKeyChecking=no -r "client\dist" "${SERVER}:${REMOTE_DIR}/client/"
    if ($LASTEXITCODE -ne 0) { Write-Host "Upload client/dist failed (optional)." -ForegroundColor Yellow }
}
scp -i $KEY -o StrictHostKeyChecking=no -r "uploads" "${SERVER}:${REMOTE_DIR}/"
if ($LASTEXITCODE -ne 0) { Write-Host "Upload uploads/ failed!" -ForegroundColor Yellow }
scp -i $KEY -o StrictHostKeyChecking=no -r "images" "${SERVER}:${REMOTE_DIR}/"
if ($LASTEXITCODE -ne 0) { Write-Host "Upload images/ failed!" -ForegroundColor Yellow }
if (Test-Path ".env") {
    scp -i $KEY -o StrictHostKeyChecking=no ".env" "${SERVER}:${REMOTE_DIR}/"
}
scp -i $KEY -o StrictHostKeyChecking=no "package.json" "${SERVER}:${REMOTE_DIR}/"
if ($LASTEXITCODE -ne 0) { Write-Host "Upload package.json failed!" -ForegroundColor Red; exit 1 }

# 3. Restart MEAN app on server (Express on port 3000)
Write-Host "`n3. Restarting MEAN app on server (PM2: apprised, node server/server.js)..." -ForegroundColor Yellow
ssh -i $KEY -o StrictHostKeyChecking=no $SERVER "cd $REMOTE_DIR && (cd server && npm install 2>/dev/null); PORT=3000 NODE_ENV=production pm2 restart apprised 2>/dev/null || (PORT=3000 NODE_ENV=production pm2 start node --name apprised -- server/server.js && pm2 save)"
if ($LASTEXITCODE -ne 0) { Write-Host "PM2 restart failed - SSH in and run: cd $REMOTE_DIR && PORT=3000 NODE_ENV=production pm2 start node --name apprised -- server/server.js && pm2 save" -ForegroundColor Yellow }

Write-Host ""
Write-Host "=== Done! MEAN app live at https://apprisedmarketing.com (18.226.186.240) ===" -ForegroundColor Green
Write-Host "API: /api/health, /api/cs, /api/login, etc. See MAKE_LIVE.md" -ForegroundColor Gray
