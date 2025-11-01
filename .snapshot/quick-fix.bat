@echo off
echo Quick IDE Fix...

REM Install chrome-devtools-mcp
npm install -g chrome-devtools-mcp

REM Start Chrome with debugging
start chrome --remote-debugging-port=9222

REM Start MCP server
npx chrome-devtools-mcp

echo Done. Chrome DevTools MCP ready.