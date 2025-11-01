# Amazon Q IDE - Curl Test Commands

## Quick Test All Panels

```

TEST-PANELS.bat

```

## Individual Panel Tests

### 1. Health Check

```

curl http://localhost:3000/api/health

```

### 2. Server Status

```

curl http://localhost:3000/api/status

```

### 3. All Panels Overview

```

curl http://localhost:3000/api/panels

```

### 4. Chat Panel

**Get Chat Status:**

```

curl http://localhost:3000/api/chat

```

**Send Message:**

```

curl -X POST http://localhost:3000/api/chat/message -H "Content-Type: application/json" -d "{\"message\":\"Hello Amazon Q\",\"provider\":\"amazonq\"}"

```

**Send to Copilot:**

```

curl -X POST http://localhost:3000/api/chat/message -H "Content-Type: application/json" -d "{\"message\":\"Explain this code\",\"provider\":\"copilot\"}"

```

### 5. File Explorer Panel

**Get Root Files:**

```

curl http://localhost:3000/api/files

```

**Get Specific Directory:**

```

curl http://localhost:3000/api/files/js

```

**Get File Content:**

```

curl http://localhost:3000/api/files/package.json

```

### 6. Terminal Panel

**Get Terminal Status:**

```

curl http://localhost:3000/api/terminal

```

**Execute Command:**

```

curl -X POST http://localhost:3000/api/terminal/execute -H "Content-Type: application/json" -d "{\"command\":\"dir\"}"

```

**Execute Node Command:**

```

curl -X POST http://localhost:3000/api/terminal/execute -H "Content-Type: application/json" -d "{\"command\":\"node --version\"}"

```

### 7. Settings Panel

**Get Settings:**

```

curl http://localhost:3000/api/settings

```

**Update Settings:**

```

curl -X PUT http://localhost:3000/api/settings -H "Content-Type: application/json" -d "{\"theme\":\"dark\",\"fontSize\":16,\"autoSave\":true}"

```

## WebSocket Test

**Using wscat (install: npm install -g wscat):**

```

wscat -c ws://localhost:3000

```

Then type messages to test WebSocket echo.

## Panel Verification Checklist


- [ ] Health endpoint responds

- [ ] Status shows all features

- [ ] Panels list shows 4 panels

- [ ] Chat accepts messages

- [ ] Files lists directory

- [ ] Terminal shows shell info

- [ ] Settings can be read/updated

- [ ] WebSocket connects

## Expected Responses

### Health Check

```

{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "Amazon Q IDE Server"
}

```

### Panels List

```

{
  "panels": [
    { "id": "chat", "name": "Chat Panel", "status": "active", "endpoint": "/api/chat" },
    { "id": "files", "name": "File Explorer", "status": "active", "endpoint": "/api/files" },
    { "id": "terminal", "name": "Terminal", "status": "active", "endpoint": "/api/terminal" },
    { "id": "settings", "name": "Settings", "status": "active", "endpoint": "/api/settings" }
  ]
}

```

## Troubleshooting

**Connection Refused:**

- Ensure server is running: `node server\basic-server.js`

- Check port 3000 is not in use

**404 Not Found:**

- Verify endpoint path is correct

- Check server logs for errors

**500 Internal Error:**

- Check server console for error details

- Verify file paths exist
