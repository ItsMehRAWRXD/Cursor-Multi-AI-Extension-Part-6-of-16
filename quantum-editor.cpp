#include <windows.h>
#include <gl/gl.h>
#include <string>
#include <vector>
#include <cmath>

#pragma comment(lib, "opengl32.lib")

struct Glyph {
    char c;
    float x, y;
    float alpha;
    float scale;
};

class QuantumEditor {
private:
    HWND hwnd;
    HDC hdc;
    HGLRC hrc;
    std::vector<std::vector<char>> buffer;
    std::vector<Glyph> particles;
    int cx = 0, cy = 0;
    float time = 0;
    
public:
    void Init(HWND window) {
        hwnd = window;
        hdc = GetDC(hwnd);
        
        PIXELFORMATDESCRIPTOR pfd = {sizeof(PIXELFORMATDESCRIPTOR), 1, PFD_DRAW_TO_WINDOW | PFD_SUPPORT_OPENGL | PFD_DOUBLEBUFFER, PFD_TYPE_RGBA, 32};
        SetPixelFormat(hdc, ChoosePixelFormat(hdc, &pfd), &pfd);
        hrc = wglCreateContext(hdc);
        wglMakeCurrent(hdc, hrc);
        
        glEnable(GL_BLEND);
        glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA);
        
        buffer.push_back(std::vector<char>());
    }
    
    void Render() {
        time += 0.016f;
        
        glClear(GL_COLOR_BUFFER_BIT);
        glLoadIdentity();
        
        // Silverstone background
        glBegin(GL_QUADS);
        for (int i = 0; i < 50; i++) {
            float x = sin(time * 0.1f + i) * 0.3f;
            float y = cos(time * 0.15f + i) * 0.2f;
            float alpha = (sin(time + i) + 1) * 0.05f;
            
            glColor4f(0.75f, 0.75f, 0.75f, alpha);
            glVertex2f(x - 0.01f, y - 0.01f);
            glVertex2f(x + 0.01f, y - 0.01f);
            glVertex2f(x + 0.01f, y + 0.01f);
            glVertex2f(x - 0.01f, y + 0.01f);
        }
        glEnd();
        
        // Silverstone text
        glColor3f(0.8f, 0.8f, 0.82f);
        for (int y = 0; y < buffer.size(); y++) {
            for (int x = 0; x < buffer[y].size(); x++) {
                RenderChar(buffer[y][x], x * 0.02f - 0.9f, 0.9f - y * 0.05f);
            }
        }
        
        // Silverstone cursor
        float pulse = (sin(time * 8) + 1) * 0.5f;
        glColor4f(0.9f, 0.9f, 0.92f, pulse);
        glBegin(GL_LINES);
        glVertex2f(cx * 0.02f - 0.9f, 0.9f - cy * 0.05f);
        glVertex2f(cx * 0.02f - 0.9f, 0.85f - cy * 0.05f);
        glEnd();
        
        SwapBuffers(hdc);
    }
    
    void RenderChar(char c, float x, float y) {
        // Minimal bitmap font
        glBegin(GL_POINTS);
        switch(c) {
            case 'A': case 'a':
                glVertex2f(x, y); glVertex2f(x+0.01f, y); glVertex2f(x, y-0.01f); glVertex2f(x+0.01f, y-0.01f);
                glVertex2f(x, y-0.02f); glVertex2f(x+0.01f, y-0.02f);
                break;
            default:
                glVertex2f(x, y); glVertex2f(x+0.005f, y); glVertex2f(x, y-0.01f); glVertex2f(x+0.005f, y-0.01f);
        }
        glEnd();
    }
    
    void OnChar(char c) {
        if (c == '\r') {
            buffer.push_back(std::vector<char>());
            cy++;
            cx = 0;
        } else if (c == '\b') {
            if (cx > 0) {
                buffer[cy].pop_back();
                cx--;
            }
        } else if (c >= 32) {
            buffer[cy].push_back(c);
            cx++;
            
            // Particle effect
            Glyph g = {c, cx * 0.02f - 0.9f, 0.9f - cy * 0.05f, 1.0f, 1.0f};
            particles.push_back(g);
        }
    }
};

QuantumEditor editor;

LRESULT CALLBACK WndProc(HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam) {
    switch(msg) {
        case WM_CREATE: editor.Init(hwnd); SetTimer(hwnd, 1, 16, NULL); return 0;
        case WM_TIMER: editor.Render(); return 0;
        case WM_CHAR: editor.OnChar((char)wParam); return 0;
        case WM_SIZE: glViewport(0, 0, LOWORD(lParam), HIWORD(lParam)); return 0;
        case WM_DESTROY: PostQuitMessage(0); return 0;
    }
    return DefWindowProc(hwnd, msg, wParam, lParam);
}

int WINAPI WinMain(HINSTANCE hInstance, HINSTANCE, LPSTR, int nCmdShow) {
    WNDCLASS wc = {0, WndProc, 0, 0, hInstance, 0, LoadCursor(0, IDC_IBEAM), 0, 0, L"QuantumEditor"};
    RegisterClass(&wc);
    
    HWND hwnd = CreateWindow(L"QuantumEditor", L"Quantum Text Editor", WS_OVERLAPPED | WS_CAPTION | WS_SYSMENU | WS_THICKFRAME | WS_MINIMIZEBOX | WS_MAXIMIZEBOX,
                            100, 100, 800, 600, 0, 0, hInstance, 0);
    ShowWindow(hwnd, nCmdShow);
    
    MSG msg;
    while(GetMessage(&msg, 0, 0, 0)) {
        TranslateMessage(&msg);
        DispatchMessage(&msg);
    }
    return 0;
}