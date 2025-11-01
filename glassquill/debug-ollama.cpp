#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <wininet.h>
#include <string>
#include <sstream>
#include <fstream>

#pragma comment(lib, "wininet.lib")

std::string httpPost(const std::string& endpoint, const std::string& data) {
    HINTERNET hInternet = InternetOpenA("Test", INTERNET_OPEN_TYPE_DIRECT, NULL, NULL, 0);
    if (!hInternet) return "[net err]";
    
    HINTERNET hConnect = InternetConnectA(hInternet, "localhost", 11434, NULL, NULL, INTERNET_SERVICE_HTTP, 0, 0);
    if (!hConnect) {
        InternetCloseHandle(hInternet);
        return "[connect err]";
    }
    
    HINTERNET hRequest = HttpOpenRequestA(hConnect, "POST", endpoint.c_str(), NULL, NULL, NULL, 0, 0);
    if (!hRequest) {
        InternetCloseHandle(hConnect);
        InternetCloseHandle(hInternet);
        return "[request err]";
    }
    
    const char* headers = "Content-Type: application/json\r\n";
    HttpSendRequestA(hRequest, headers, (DWORD)strlen(headers), (LPVOID)data.c_str(), (DWORD)data.length());
    
    std::string response;
    char buffer[4096];
    DWORD bytesRead;
    while (InternetReadFile(hRequest, buffer, sizeof(buffer), &bytesRead) && bytesRead > 0) {
        response.append(buffer, bytesRead);
    }
    
    InternetCloseHandle(hRequest);
    InternetCloseHandle(hConnect);
    InternetCloseHandle(hInternet);
    
    return response;
}

int main() {
    std::string prompt = "AGENT TASK: read the code below and implement whatever is missing. "
        "Respond with JSON actions only:\n"
        "{\"actions\":[\n"
        "  {\"type\":\"write_file\",\"path\":\"current\",\"content\":\"...\"},\n"
        "  {\"type\":\"run_command\",\"cmd\":\"...\"}\n"
        "]}\n\n"
        "---- CODE START ----\n"
        "int main() { return 0; }\n"
        "---- CODE END ----";
    
    std::ostringstream json;
    json << "{\"model\":\"qwen2.5-coder:7b\",\"prompt\":\"";
    for (char c : prompt) {
        if (c == '"') json << "\\\"";
        else if (c == '\\') json << "\\\\";
        else if (c == '\n') json << "\\n";
        else json << c;
    }
    json << "\",\"stream\":false}";
    
    std::string resp = httpPost("/api/generate", json.str());
    
    std::ofstream out("D:\\cursor-multi-ai-extension\\glassquill\\ollama-response.txt");
    out << "=== FULL RESPONSE ===\n" << resp << "\n\n";
    
    size_t pos = resp.rfind("\"response\":\"");
    if (pos != std::string::npos) {
        pos += 12;
        size_t end = resp.find("\"", pos);
        if (end != std::string::npos) {
            std::string result = resp.substr(pos, end - pos);
            size_t off = 0;
            while ((off = result.find("\\n", off)) != std::string::npos)
                result.replace(off, 2, "\n");
            out << "=== EXTRACTED RESPONSE ===\n" << result << "\n";
        }
    }
    
    out.close();
    MessageBoxA(NULL, "Response saved to ollama-response.txt", "Debug", MB_OK);
    return 0;
}
