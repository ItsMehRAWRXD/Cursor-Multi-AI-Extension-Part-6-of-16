@echo off
echo Building Triple AI IDE...

cl /nologo /O2 src\triple-ai-ide.cpp /Fe:TripleAI-IDE.exe kernel32.lib user32.lib wininet.lib 2>nul || (
    gcc -O2 src\triple-ai-ide.cpp -o TripleAI-IDE.exe -lkernel32 -luser32 -lwininet 2>nul || (
        echo No compiler found!
        pause
        exit /b 1
    )
)

if exist TripleAI-IDE.exe (
    echo ✅ Triple AI IDE built!
    echo.
    echo Features:
    echo   🤖 Ollama (Local AI)
    echo   ☁️ Amazon Q (AWS AI) 
    echo   🧠 Claude (Anthropic AI)
    echo   🚀 Ask All 3 Simultaneously
    echo.
    start TripleAI-IDE.exe
) else (
    echo Build failed
)
pause