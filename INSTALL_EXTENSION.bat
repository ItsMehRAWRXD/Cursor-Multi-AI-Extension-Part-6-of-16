@echo off
echo Installing Multi-AI Extension...
cd /d D:\cursor-multi-ai-extension
call npm install
call npm run compile
echo.
echo Building VSIX package...
call npx vsce package
echo.
echo Extension built: cursor-multi-ai-1.0.0.vsix
echo.
echo To install in VS Code/Cursor:
echo code --install-extension cursor-multi-ai-1.0.0.vsix
echo.
timeout /t 5 /nobreak >nul
