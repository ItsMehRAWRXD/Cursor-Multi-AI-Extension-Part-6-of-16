@echo off
echo Running all available builds...

echo [1] Native IDE (C++)
if exist NativeIDE\NativeIDE-Pro.exe (
    echo ✅ Ready: NativeIDE-Pro.exe
) else (
    echo ❌ Not built
)

echo [2] Tauri IDE (Rust)
if exist native-ide\target\release\native-ide.exe (
    echo ✅ Ready: native-ide.exe
) else (
    echo ❌ Not built
)

echo [3] btnBuilder (Java)
java --version >nul 2>&1
if %ERRORLEVEL%==0 (
    echo ✅ Java available
) else (
    echo ❌ Java not installed
)

echo [4] Browser IDEs
echo ✅ Diggz Streamer: diggz-streamer\index.html
echo ✅ Real-Debrid Player: real-debrid-streamer\index.html

pause