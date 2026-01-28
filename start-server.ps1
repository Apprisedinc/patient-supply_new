# Apprised Marketing Website - Complete Startup Script
# This script ensures EVERYTHING starts correctly every time

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Apprised Marketing Website Startup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to script directory (where this script is located)
$projectDir = $PSScriptRoot
if (-not (Test-Path $projectDir)) {
    # Fallback: try nested directory structure
    $projectDir = Join-Path (Split-Path $PSScriptRoot -Parent) "apprised_marketing-main"
    if (-not (Test-Path $projectDir)) {
        Write-Host "ERROR: Project directory not found!" -ForegroundColor Red
        Write-Host "Current location: $PSScriptRoot" -ForegroundColor Red
        exit 1
    }
}

Set-Location $projectDir
Write-Host "✓ Working directory: $projectDir" -ForegroundColor Green

# Step 1: Check and start MongoDB (with admin privileges if needed)
Write-Host ""
Write-Host "Step 1: Checking MongoDB..." -ForegroundColor Yellow
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
if ($mongoService) {
    if ($mongoService.Status -eq "Running") {
        Write-Host "✓ MongoDB is already running" -ForegroundColor Green
    } else {
        Write-Host "Starting MongoDB service (may require admin privileges)..." -ForegroundColor Yellow
        try {
            # Try to start normally first
            Start-Service -Name "MongoDB" -ErrorAction Stop
            Start-Sleep -Seconds 3
            Write-Host "✓ MongoDB started successfully" -ForegroundColor Green
        } catch {
            # If that fails, try with admin privileges
            Write-Host "Requesting admin privileges to start MongoDB..." -ForegroundColor Yellow
            try {
                $process = Start-Process powershell -Verb RunAs -ArgumentList "-Command", "Start-Service -Name 'MongoDB'; Start-Sleep -Seconds 3" -PassThru -Wait -NoNewWindow
                Start-Sleep -Seconds 2
                $mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
                if ($mongoService.Status -eq "Running") {
                    Write-Host "✓ MongoDB started with admin privileges" -ForegroundColor Green
                } else {
                    Write-Host "⚠️  MongoDB service exists but couldn't be started" -ForegroundColor Yellow
                    Write-Host "   Please start it manually: sc.exe start MongoDB" -ForegroundColor Yellow
                }
            } catch {
                Write-Host "⚠️  Could not start MongoDB service automatically" -ForegroundColor Yellow
                Write-Host "   Please start it manually: sc.exe start MongoDB" -ForegroundColor Yellow
                Write-Host "   Or use MongoDB Atlas (cloud database)" -ForegroundColor Yellow
            }
        }
    }
} else {
    Write-Host "⚠️  MongoDB service not found" -ForegroundColor Yellow
    Write-Host "   If using MongoDB Atlas, this is normal" -ForegroundColor Yellow
    Write-Host "   If using local MongoDB, make sure it's installed" -ForegroundColor Yellow
}

# Step 2: Check and free port 3000
Write-Host ""
Write-Host "Step 2: Checking port 3000..." -ForegroundColor Yellow
$port3000 = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
if ($port3000) {
    Write-Host "Port 3000 is in use. Stopping processes..." -ForegroundColor Yellow
    $nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
    if ($nodeProcesses) {
        $nodeProcesses | Stop-Process -Force
        Start-Sleep -Seconds 2
        Write-Host "✓ Stopped Node.js processes" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Port 3000 is in use but no Node.js processes found" -ForegroundColor Yellow
        Write-Host "   You may need to stop the process manually" -ForegroundColor Yellow
    }
} else {
    Write-Host "✓ Port 3000 is available" -ForegroundColor Green
}

# Step 3: Check for .env file
Write-Host ""
Write-Host "Step 3: Checking .env file..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    @"
DB=mongodb://localhost:27017/apprised-dashboard
HOST=http://localhost:3000
emailpassword=
"@ | Out-File -FilePath ".env" -Encoding utf8
    Write-Host "✓ .env file created" -ForegroundColor Green
} else {
    Write-Host "✓ .env file exists" -ForegroundColor Green
}

# Step 4: Check if node_modules exists
Write-Host ""
Write-Host "Step 4: Checking dependencies..." -ForegroundColor Yellow
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host "✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✓ Dependencies installed" -ForegroundColor Green
}

# Step 5: Check database and admin user
Write-Host ""
Write-Host "Step 5: Checking database connection..." -ForegroundColor Yellow
try {
    $checkResult = node check-admin-user.js 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Database check failed. Creating admin user..." -ForegroundColor Yellow
        node create-admin-user.js
    } else {
        Write-Host "✓ Database connection verified" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️  Could not check database. Continuing anyway..." -ForegroundColor Yellow
    Write-Host "   Make sure MongoDB is running" -ForegroundColor Yellow
}

# Step 6: Verify package.json has the fix
Write-Host ""
Write-Host "Step 6: Verifying package.json..." -ForegroundColor Yellow
$packageJson = Get-Content "package.json" -Raw
if ($packageJson -notmatch "NODE_OPTIONS=--openssl-legacy-provider") {
    Write-Host "WARNING: package.json may need the OpenSSL fix!" -ForegroundColor Yellow
    Write-Host "The dev script should include: NODE_OPTIONS=--openssl-legacy-provider" -ForegroundColor Yellow
} else {
    Write-Host "✓ package.json has Node.js v24+ fix" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Starting Development Server..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Server will be available at:" -ForegroundColor Green
Write-Host "  • Main: http://localhost:3000" -ForegroundColor White
Write-Host "  • Portfolio: http://localhost:3000/portfolio" -ForegroundColor White
Write-Host "  • Admin: http://localhost:3000/dashboard/login" -ForegroundColor White
Write-Host ""
Write-Host "Login: admin / admin123" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Start the server
npm run dev
