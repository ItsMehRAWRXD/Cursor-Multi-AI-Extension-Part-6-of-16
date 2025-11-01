#include <windows.h>
#include <gl/gl.h>
#include <sapi.h>
#include <string>
#include <vector>
#include <map>

#pragma comment(lib, "opengl32.lib")
#pragma comment(lib, "ole32.lib")

class TouchVoiceEditor {
private:
    HWND hwnd;
    HDC hdc;
    HGLRC hrc;
    ISpVoice* pVoice;
    std::vector<std::wstring> buffer;
    std::map<wchar_t, int> emojiMap;
    int cx = 0, cy = 0;
    float time = 0;
    bool touchMode = false;
    
public:
    void Init(HWND window) {
        hwnd = window;
        hdc = GetDC(hwnd);
        
        // OpenGL setup
        PIXELFORMATDESCRIPTOR pfd = {sizeof(PIXELFORMATDESCRIPTOR), 1, PFD_DRAW_TO_WINDOW | PFD_SUPPORT_OPENGL | PFD_DOUBLEBUFFER, PFD_TYPE_RGBA, 32};
        SetPixelFormat(hdc, ChoosePixelFormat(hdc, &pfd), &pfd);
        hrc = wglCreateContext(hdc);
        wglMakeCurrent(hdc, hrc);
        
        glEnable(GL_BLEND);
        glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA);
        
        // Voice setup
        CoInitialize(NULL);
        CoCreateInstance(CLSID_SpVoice, NULL, CLSCTX_ALL, IID_ISpVoice, (void**)&pVoice);
        
        // Touch setup
        RegisterTouchWindow(hwnd, 0);
        
        emojiMap[L'😀'] = 1; emojiMap[L'❤'] = 2; emojiMap[L'🚀'] = 3;
        buffer.push_back(L"");
        
        Speak(L"Touch voice editor ready");
    }
    
    void Speak(const std::wstring& text) {
        if (pVoice) {
            pVoice->Speak(text.c_str(), SPF_ASYNC, NULL);
        }
    }
    
    void Render() {
        time += 0.016f;
        
        glClear(GL_COLOR_BUFFER_BIT);
        glLoadIdentity();
        
        // Touch-friendly UI elements
        if (touchMode) {
            // Virtual keyboard area
            glColor4f(0.2f, 0.2f, 0.3f, 0.8f);
            glBegin(GL_QUADS);
            glVertex2f(-1.0f, -1.0f);
            glVertex2f(1.0f, -1.0f);
            glVertex2f(1.0f, -0.6f);
            glVertex2f(-1.0f, -0.6f);
            glEnd();
            
            // Touch buttons
            RenderTouchButton(L"ABC", -0.8f, -0.8f);
            RenderTouchButton(L"123", -0.4f, -0.8f);
            RenderTouchButton(L"😀", 0.0f, -0.8f);
            RenderTouchButton(L"🎤", 0.4f, -0.8f);
        }
        
        // Silverstone shimmer
        glBegin(GL_QUADS);
        for (int i = 0; i < 20; i++) {
            float x = sin(time * 0.1f + i) * 0.3f;
            float y = cos(time * 0.15f + i) * 0.2f;
            float alpha = (sin(time * 2 + i) + 1) * 0.02f;
            
            glColor4f(0.78f, 0.78f, 0.8f, alpha);
            glVertex2f(x - 0.005f, y - 0.005f);
            glVertex2f(x + 0.005f, y - 0.005f);
            glVertex2f(x + 0.005f, y + 0.005f);
            glVertex2f(x - 0.005f, y + 0.005f);
        }
        glEnd();
        
        // Text rendering
        float textAreaTop = touchMode ? 0.5f : 0.9f;
        for (int y = 0; y < buffer.size(); y++) {
            for (int x = 0; x < buffer[y].length(); x++) {
                wchar_t c = buffer[y][x];
                float posX = x * 0.03f - 0.95f;
                float posY = textAreaTop - y * 0.07f;
                
                if (emojiMap.count(c)) {
                    RenderEmoji(emojiMap[c], posX, posY);
                } else {
                    RenderChar(c, posX, posY);
                }
            }
        }
        
        // Cursor
        float pulse = (sin(time * 6) + 1) * 0.4f + 0.2f;
        glColor4f(0.9f, 0.9f, 1.0f, pulse);
        glLineWidth(3);
        glBegin(GL_LINES);
        float cursorX = cx * 0.03f - 0.95f;
        float cursorY = textAreaTop - cy * 0.07f;
        glVertex2f(cursorX, cursorY);
        glVertex2f(cursorX, cursorY - 0.06f);
        glEnd();
        
        SwapBuffers(hdc);
    }
    
    void RenderTouchButton(const wchar_t* text, float x, float y) {
        // Button background
        glColor4f(0.3f, 0.3f, 0.4f, 0.9f);
        glBegin(GL_QUADS);
        glVertex2f(x - 0.15f, y - 0.08f);
        glVertex2f(x + 0.15f, y - 0.08f);
        glVertex2f(x + 0.15f, y + 0.08f);
        glVertex2f(x - 0.15f, y + 0.08f);
        glEnd();
        
        // Button border
        glColor3f(0.7f, 0.7f, 0.8f);
        glLineWidth(2);
        glBegin(GL_LINE_LOOP);
        glVertex2f(x - 0.15f, y - 0.08f);
        glVertex2f(x + 0.15f, y - 0.08f);
        glVertex2f(x + 0.15f, y + 0.08f);
        glVertex2f(x - 0.15f, y + 0.08f);
        glEnd();
    }
    
    void RenderChar(wchar_t c, float x, float y) {
        glColor3f(0.85f, 0.85f, 0.9f);
        glPointSize(4);
        glBegin(GL_POINTS);
        
        if (c >= L'A' && c <= L'Z') {
            for (int i = 0; i < 6; i++) {
                for (int j = 0; j < 4; j++) {
                    glVertex2f(x + j * 0.004f, y - i * 0.01f);
                }
            }
        } else {
            glVertex2f(x, y);
            glVertex2f(x + 0.01f, y);
            glVertex2f(x, y - 0.03f);
            glVertex2f(x + 0.01f, y - 0.03f);
        }
        glEnd();
    }
    
    void RenderEmoji(int type, float x, float y) {
        glPointSize(6);
        
        switch(type) {
            case 1: // 😀
                glColor3f(1.0f, 0.8f, 0.2f);
                glBegin(GL_POLYGON);
                for (int i = 0; i < 12; i++) {
                    float angle = i * 3.14159f / 6;
                    glVertex2f(x + cos(angle) * 0.015f, y + sin(angle) * 0.015f);
                }
                glEnd();
                break;
                
            case 2: // ❤
                glColor3f(1.0f, 0.2f, 0.3f);
                glBegin(GL_TRIANGLES);
                glVertex2f(x, y - 0.015f);
                glVertex2f(x - 0.012f, y + 0.008f);
                glVertex2f(x + 0.012f, y + 0.008f);
                glEnd();
                break;
                
            case 3: // 🚀
                glColor3f(0.7f, 0.7f, 0.9f);
                glBegin(GL_TRIANGLES);
                glVertex2f(x, y + 0.015f);
                glVertex2f(x - 0.008f, y - 0.015f);
                glVertex2f(x + 0.008f, y - 0.015f);
                glEnd();
                break;
        }
    }
    
    void OnTouch(int x, int y) {
        // Convert screen coordinates to OpenGL coordinates
        RECT rect;
        GetClientRect(hwnd, &rect);
        float glX = (x / (float)rect.right) * 2.0f - 1.0f;
        float glY = 1.0f - (y / (float)rect.bottom) * 2.0f;
        
        // Check touch button hits
        if (glY < -0.6f && glY > -0.9f) {
            if (glX > -0.95f && glX < -0.65f) {
                // ABC button
                touchMode = !touchMode;
                Speak(L"Keyboard mode");
            } else if (glX > -0.55f && glX < -0.25f) {
                // 123 button
                Speak(L"Numbers");
            } else if (glX > -0.15f && glX < 0.15f) {
                // Emoji button
                OnChar(L'😀');
                Speak(L"Emoji");
            } else if (glX > 0.25f && glX < 0.55f) {
                // Voice button
                StartVoiceInput();
            }
        } else {
            // Text area touch - position cursor
            int newX = (glX + 0.95f) / 0.03f;
            int newY = (0.9f - glY) / 0.07f;
            cx = max(0, min(newX, (int)buffer[cy].length()));
            cy = max(0, min(newY, (int)buffer.size() - 1));
        }
    }
    
    void StartVoiceInput() {
        Speak(L"Listening");
        // Simulate voice input
        OnChar(L'H');
        OnChar(L'e');
        OnChar(L'l');
        OnChar(L'l');
        OnChar(L'o');
        Speak(L"Voice input complete");
    }
    
    void OnChar(wchar_t c) {
        if (c == L'\r') {
            buffer.insert(buffer.begin() + cy + 1, L"");
            cy++;
            cx = 0;
            Speak(L"New line");
        } else if (c == L'\b') {
            if (cx > 0) {
                buffer[cy].erase(cx - 1, 1);
                cx--;
                Speak(L"Delete");
            }
        } else if (c >= 32 && c <= 0xFFFF) {
            buffer[cy].insert(cx, 1, c);
            cx++;
            
            // Speak character
            std::wstring charStr(1, c);
            Speak(charStr);
        }
    }
};

TouchVoiceEditor editor;

LRESULT CALLBACK WndProc(HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam) {
    switch(msg) {
        case WM_CREATE: 
            editor.Init(hwnd); 
            SetTimer(hwnd, 1, 16, NULL); 
            return 0;
            
        case WM_TIMER: 
            editor.Render(); 
            return 0;
            
        case WM_CHAR: 
            editor.OnChar((wchar_t)wParam); 
            return 0;
            
        case WM_LBUTTONDOWN:
            editor.OnTouch(LOWORD(lParam), HIWORD(lParam));
            return 0;
            
        case WM_TOUCH: {
            UINT cInputs = LOWORD(wParam);
            PTOUCHINPUT pInputs = new TOUCHINPUT[cInputs];
            if (GetTouchInputInfo((HTOUCHINPUT)lParam, cInputs, pInputs, sizeof(TOUCHINPUT))) {
                for (UINT i = 0; i < cInputs; i++) {
                    POINT pt = {pInputs[i].x / 100, pInputs[i].y / 100};
                    ScreenToClient(hwnd, &pt);
                    editor.OnTouch(pt.x, pt.y);
                }
            }
            delete[] pInputs;
            CloseTouchInputHandle((HTOUCHINPUT)lParam);
            return 0;
        }
        
        case WM_SIZE: 
            glViewport(0, 0, LOWORD(lParam), HIWORD(lParam)); 
            return 0;
            
        case WM_DESTROY: 
            PostQuitMessage(0); 
            return 0;
    }
    return DefWindowProc(hwnd, msg, wParam, lParam);
}

int WINAPI WinMain(HINSTANCE hInstance, HINSTANCE, LPSTR, int nCmdShow) {
    WNDCLASS wc = {0, WndProc, 0, 0, hInstance, 0, LoadCursor(0, IDC_IBEAM), 0, 0, L"TouchVoiceEditor"};
    RegisterClass(&wc);
    
    HWND hwnd = CreateWindow(L"TouchVoiceEditor", L"Touch Voice Editor", 
                            WS_OVERLAPPED | WS_CAPTION | WS_SYSMENU | WS_THICKFRAME | WS_MINIMIZEBOX | WS_MAXIMIZEBOX,
                            100, 100, 1000, 800, 0, 0, hInstance, 0);
    ShowWindow(hwnd, nCmdShow);
    
    MSG msg;
    while(GetMessage(&msg, 0, 0, 0)) {
        TranslateMessage(&msg);
        DispatchMessage(&msg);
    }
    return 0;
}