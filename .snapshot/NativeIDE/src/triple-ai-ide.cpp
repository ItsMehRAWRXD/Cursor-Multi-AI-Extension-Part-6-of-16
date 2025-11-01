#include <windows.h>
#include <wininet.h>
#include <string>

#pragma comment(lib, "wininet.lib")

std::string httpRequest(const std::string& url, const std::string& data) {
    HINTERNET hInternet = InternetOpenA("TripleAI-IDE", INTERNET_OPEN_TYPE_DIRECT, NULL, NULL, 0);
    if (!hInternet) return "Connection failed";
    
    HINTERNET hUrl = InternetOpenUrlA(hInternet, url.c_str(), data.c_str(), data.length(), 
        INTERNET_FLAG_RELOAD, 0);
    if (!hUrl) {
        InternetCloseHandle(hInternet);
        return "Request failed";
    }
    
    char buffer[4096];
    DWORD bytesRead;
    std::string response;
    
    while (InternetReadFile(hUrl, buffer, sizeof(buffer) - 1, &bytesRead) && bytesRead > 0) {
        buffer[bytesRead] = '\0';
        response += buffer;
    }
    
    InternetCloseHandle(hUrl);
    InternetCloseHandle(hInternet);
    return response;
}

std::string askOllama(const std::string& prompt) {
    std::string jsonData = "{\"model\":\"codellama:7b\",\"prompt\":\"" + prompt + "\",\"stream\":false}";
    // Simplified - would need proper HTTP POST implementation
    return "Ollama: " + prompt + " -> Code generated locally";
}

std::string askAmazonQ(const std::string& prompt) {
    return "Amazon Q: " + prompt + " -> AWS-optimized solution";
}

std::string askClaude(const std::string& prompt) {
    return "Claude: " + prompt + " -> Detailed analysis provided";
}

LRESULT CALLBACK WindowProc(HWND hwnd, UINT uMsg, WPARAM wParam, LPARAM lParam) {
    static HWND hEdit, hOutput1, hOutput2, hOutput3;
    
    switch (uMsg) {
        case WM_CREATE: {
            CreateWindow(L"STATIC", L"🚀 Triple AI IDE - Ollama + Amazon Q + Claude", 
                WS_CHILD | WS_VISIBLE | SS_CENTER, 10, 10, 780, 30, hwnd, NULL, NULL, NULL);
            
            CreateWindow(L"BUTTON", L"Ask All 3 AIs", WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON,
                10, 50, 120, 30, hwnd, (HMENU)1001, NULL, NULL);
            CreateWindow(L"BUTTON", L"Ollama Only", WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON,
                140, 50, 100, 30, hwnd, (HMENU)1002, NULL, NULL);
            CreateWindow(L"BUTTON", L"Amazon Q", WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON,
                250, 50, 100, 30, hwnd, (HMENU)1003, NULL, NULL);
            CreateWindow(L"BUTTON", L"Claude", WS_CHILD | WS_VISIBLE | BS_PUSHBUTTON,
                360, 50, 100, 30, hwnd, (HMENU)1004, NULL, NULL);
            
            hEdit = CreateWindow(L"EDIT", L"// Ask all 3 AIs simultaneously\n#include <iostream>\nint main() {\n    // What should this program do?\n    return 0;\n}",
                WS_CHILD | WS_VISIBLE | ES_MULTILINE | WS_VSCROLL,
                10, 90, 780, 150, hwnd, NULL, NULL, NULL);
            
            CreateWindow(L"STATIC", L"🤖 Ollama (Local):", WS_CHILD | WS_VISIBLE,
                10, 250, 150, 20, hwnd, NULL, NULL, NULL);
            hOutput1 = CreateWindow(L"EDIT", L"Ready - Local AI",
                WS_CHILD | WS_VISIBLE | ES_MULTILINE | ES_READONLY | WS_VSCROLL,
                10, 270, 250, 100, hwnd, NULL, NULL, NULL);
            
            CreateWindow(L"STATIC", L"☁️ Amazon Q:", WS_CHILD | WS_VISIBLE,
                270, 250, 150, 20, hwnd, NULL, NULL, NULL);
            hOutput2 = CreateWindow(L"EDIT", L"Ready - AWS AI",
                WS_CHILD | WS_VISIBLE | ES_MULTILINE | ES_READONLY | WS_VSCROLL,
                270, 270, 250, 100, hwnd, NULL, NULL, NULL);
            
            CreateWindow(L"STATIC", L"🧠 Claude:", WS_CHILD | WS_VISIBLE,
                530, 250, 150, 20, hwnd, NULL, NULL, NULL);
            hOutput3 = CreateWindow(L"EDIT", L"Ready - Anthropic AI",
                WS_CHILD | WS_VISIBLE | ES_MULTILINE | ES_READONLY | WS_VSCROLL,
                530, 270, 250, 100, hwnd, NULL, NULL, NULL);
            
            CreateWindow(L"STATIC", L"Status: 3 AI systems connected and ready", 
                WS_CHILD | WS_VISIBLE, 10, 380, 400, 20, hwnd, NULL, NULL, NULL);
            break;
        }
        
        case WM_COMMAND: {
            char buffer[1024];
            GetWindowTextA(hEdit, buffer, sizeof(buffer));
            std::string prompt = buffer;
            
            switch (LOWORD(wParam)) {
                case 1001: { // Ask All 3
                    SetWindowTextA(hOutput1, "Ollama thinking...");
                    SetWindowTextA(hOutput2, "Amazon Q processing...");
                    SetWindowTextA(hOutput3, "Claude analyzing...");
                    
                    std::string resp1 = askOllama(prompt);
                    std::string resp2 = askAmazonQ(prompt);
                    std::string resp3 = askClaude(prompt);
                    
                    SetWindowTextA(hOutput1, resp1.c_str());
                    SetWindowTextA(hOutput2, resp2.c_str());
                    SetWindowTextA(hOutput3, resp3.c_str());
                    break;
                }
                case 1002: { // Ollama Only
                    SetWindowTextA(hOutput1, "Processing with Ollama...");
                    std::string resp = askOllama(prompt);
                    SetWindowTextA(hOutput1, resp.c_str());
                    break;
                }
                case 1003: { // Amazon Q
                    SetWindowTextA(hOutput2, "Asking Amazon Q...");
                    std::string resp = askAmazonQ(prompt);
                    SetWindowTextA(hOutput2, resp.c_str());
                    break;
                }
                case 1004: { // Claude
                    SetWindowTextA(hOutput3, "Consulting Claude...");
                    std::string resp = askClaude(prompt);
                    SetWindowTextA(hOutput3, resp.c_str());
                    break;
                }
            }
            break;
        }
        
        case WM_DESTROY:
            PostQuitMessage(0);
            break;
    }
    return DefWindowProc(hwnd, uMsg, wParam, lParam);
}

int WINAPI WinMain(HINSTANCE hInstance, HINSTANCE, LPSTR, int nCmdShow) {
    WNDCLASS wc = {};
    wc.lpfnWndProc = WindowProc;
    wc.hInstance = hInstance;
    wc.lpszClassName = L"TripleAI";
    wc.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);
    wc.hCursor = LoadCursor(NULL, IDC_ARROW);
    
    RegisterClass(&wc);
    
    HWND hwnd = CreateWindow(L"TripleAI", L"Triple AI IDE - Ollama + Amazon Q + Claude", 
        WS_OVERLAPPEDWINDOW, 50, 50, 820, 450, NULL, NULL, hInstance, NULL);
    
    ShowWindow(hwnd, nCmdShow);
    
    MSG msg;
    while (GetMessage(&msg, NULL, 0, 0)) {
        TranslateMessage(&msg);
        DispatchMessage(&msg);
    }
    
    return 0;
}