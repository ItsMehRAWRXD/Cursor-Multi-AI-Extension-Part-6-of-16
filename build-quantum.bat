@echo off
echo Building Silverstone Quantum Editor...

cl /O2 quantum-editor.cpp /Fe:quantum-editor.exe opengl32.lib user32.lib gdi32.lib

if exist quantum-editor.exe (
    echo ✨ Silverstone Quantum Editor ready
    quantum-editor.exe
) else (
    echo Build failed
)
pause