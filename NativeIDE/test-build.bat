@echo off
echo Testing Native IDE build...

cl /nologo /O2 /EHsc /W0 src\main.cpp /Fe:NativeIDE-Test.exe kernel32.lib user32.lib gdi32.lib comctl32.lib shell32.lib comdlg32.lib

if exist NativeIDE-Test.exe (
    echo ✅ Build successful!
    echo Starting IDE...
    start NativeIDE-Test.exe
) else (
    echo ❌ Build failed
)
pause