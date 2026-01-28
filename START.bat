@echo off
REM Apprised Marketing Website - Quick Start Batch File
REM Double-click this file to start everything!

echo ========================================
echo   Apprised Marketing Website Startup
echo ========================================
echo.

REM Navigate to script directory
cd /d "%~dp0"

REM Check if PowerShell is available
where powershell >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: PowerShell not found!
    pause
    exit /b 1
)

REM Run the PowerShell startup script
echo Starting server...
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0start-server.ps1"

REM Keep window open if there's an error
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Server stopped or encountered an error.
    pause
)

