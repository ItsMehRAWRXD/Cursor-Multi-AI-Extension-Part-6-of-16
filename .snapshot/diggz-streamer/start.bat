@echo off
echo ===============================================
echo 🎬 Real Diggz Streamer - Starting Server
echo ===============================================

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js not found
    echo Install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

REM Install dependencies if needed
if not exist node_modules (
    echo [SETUP] Installing dependencies...
    npm install
)

echo [INFO] Starting Diggz server...
echo.
echo Requirements:
echo   1. Jackett running on http://localhost:9117
echo   2. Real-Debrid API key
echo   3. TMDB API key (optional, for metadata)
echo.
echo Configure Jackett:
echo   - Download from: https://github.com/Jackett/Jackett
echo   - Add indexers (1337x, RARBG, etc.)
echo   - Copy API key to server.js
echo.

REM Start the server
npm start