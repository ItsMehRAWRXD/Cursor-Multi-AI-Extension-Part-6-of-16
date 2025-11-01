/**
 * Project Manager
 * Handles project creation, cloning, and workspace management
 */

class ProjectManager {
    constructor(ide) {
        this.ide = ide;
        this.currentProject = null;
        this.recentProjects = [];
        
        this.initialize();
    }

    initialize() {
        console.log('Initializing Project Manager...');
        this.loadRecentProjects();
    }

    async createProject(projectName, template = 'empty') {
        try {
            console.log('Creating project:', projectName);
            
            // Generate project structure
            const projectStructure = this.generateProjectStructure(projectName, template);
            
            // Create project directory
            const projectPath = `./projects/${projectName}`;
            
            // Simulate project creation
            this.currentProject = {
                name: projectName,
                path: projectPath,
                template,
                created: new Date(),
                lastOpened: new Date()
            };
            
            // Add to recent projects
            this.addToRecentProjects(this.currentProject);
            
            // Open the project
            await this.ide.fileManager.openFolder(projectPath);
            
            this.ide.showSuccess(`Project "${projectName}" created successfully!`);
            
        } catch (error) {
            console.error('Error creating project:', error);
            this.ide.showError(`Failed to create project: ${error.message}`);
        }
    }

    generateProjectStructure(projectName, template) {
        const templates = {
            empty: {
                files: [
                    { name: 'README.md', content: `# ${projectName}\n\nThis is a new project created with Amazon Q IDE.` },
                    { name: '.gitignore', content: 'node_modules/\n.env\n*.log\n' }
                ]
            },
            
            'react-app': {
                files: [
                    { name: 'package.json', content: this.getReactPackageJson(projectName) },
                    { name: 'src/App.js', content: this.getReactAppComponent() },
                    { name: 'src/index.js', content: this.getReactIndexComponent() },
                    { name: 'public/index.html', content: this.getReactIndexHtml(projectName) },
                    { name: 'README.md', content: `# ${projectName}\n\nA React application created with Amazon Q IDE.` }
                ]
            },
            
            'node-api': {
                files: [
                    { name: 'package.json', content: this.getNodeApiPackageJson(projectName) },
                    { name: 'server.js', content: this.getNodeApiServer() },
                    { name: 'routes/api.js', content: this.getNodeApiRoutes() },
                    { name: 'README.md', content: `# ${projectName}\n\nA Node.js API created with Amazon Q IDE.` }
                ]
            },
            
            'python-app': {
                files: [
                    { name: 'main.py', content: this.getPythonMain() },
                    { name: 'requirements.txt', content: 'flask==2.3.0\nrequests==2.31.0\n' },
                    { name: 'README.md', content: `# ${projectName}\n\nA Python application created with Amazon Q IDE.` }
                ]
            },
            
            'aws-lambda': {
                files: [
                    { name: 'lambda_function.py', content: this.getLambdaFunction() },
                    { name: 'requirements.txt', content: 'boto3==1.28.0\n' },
                    { name: 'template.yaml', content: this.getSAMTemplate(projectName) },
                    { name: 'README.md', content: `# ${projectName}\n\nAn AWS Lambda function created with Amazon Q IDE.` }
                ]
            }
        };

        return templates[template] || templates.empty;
    }

    getReactPackageJson(projectName) {
        return `{
  "name": "${projectName.toLowerCase()}",
  "version": "0.1.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "eslintConfig": {
    "extends": [
      "react-app",
      "react-app/jest"
    ]
  },
  "browserslist": {
    "production": [
      ">0.2%",
      "not dead",
      "not op_mini all"
    ],
    "development": [
      "last 1 chrome version",
      "last 1 firefox version",
      "last 1 safari version"
    ]
  }
}`;
    }

    getReactAppComponent() {
        return `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Amazon Q IDE</h1>
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;`;
    }

    getReactIndexComponent() {
        return `import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`;
    }

    getReactIndexHtml(projectName) {
        return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <meta name="description" content="Web site created using Amazon Q IDE" />
    <title>${projectName}</title>
  </head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>`;
    }

    getNodeApiPackageJson(projectName) {
        return `{
  "name": "${projectName.toLowerCase()}",
  "version": "1.0.0",
  "description": "A Node.js API created with Amazon Q IDE",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "helmet": "^7.0.0",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1",
    "jest": "^29.6.4"
  },
  "keywords": [
    "api",
    "nodejs",
    "express",
    "amazon-q-ide"
  ],
  "author": "Amazon Q IDE Team",
  "license": "MIT"
}`;
    }

    getNodeApiServer() {
        return `const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Amazon Q IDE API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use('/api', require('./routes/api'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl
  });
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
  console.log(\`Health check: http://localhost:\${PORT}/api/health\`);
});`;
    }

    getNodeApiRoutes() {
        return `const express = require('express');
const router = express.Router();

// Sample data
let items = [
  { id: 1, name: 'Item 1', description: 'First item' },
  { id: 2, name: 'Item 2', description: 'Second item' },
  { id: 3, name: 'Item 3', description: 'Third item' }
];

// GET /api/items
router.get('/items', (req, res) => {
  res.json({
    success: true,
    data: items,
    count: items.length
  });
});

// GET /api/items/:id
router.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(item => item.id === id);
  
  if (!item) {
    return res.status(404).json({
      success: false,
      error: 'Item not found'
    });
  }
  
  res.json({
    success: true,
    data: item
  });
});

// POST /api/items
router.post('/items', (req, res) => {
  const { name, description } = req.body;
  
  if (!name) {
    return res.status(400).json({
      success: false,
      error: 'Name is required'
    });
  }
  
  const newItem = {
    id: items.length + 1,
    name,
    description: description || ''
  };
  
  items.push(newItem);
  
  res.status(201).json({
    success: true,
    data: newItem
  });
});

// PUT /api/items/:id
router.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, description } = req.body;
  const itemIndex = items.findIndex(item => item.id === id);
  
  if (itemIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Item not found'
    });
  }
  
  items[itemIndex] = {
    ...items[itemIndex],
    name: name || items[itemIndex].name,
    description: description || items[itemIndex].description
  };
  
  res.json({
    success: true,
    data: items[itemIndex]
  });
});

// DELETE /api/items/:id
router.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const itemIndex = items.findIndex(item => item.id === id);
  
  if (itemIndex === -1) {
    return res.status(404).json({
      success: false,
      error: 'Item not found'
    });
  }
  
  items.splice(itemIndex, 1);
  
  res.json({
    success: true,
    message: 'Item deleted successfully'
  });
});

module.exports = router;`;
    }

    getPythonMain() {
        return `#!/usr/bin/env python3
"""
Sample Python application created with Amazon Q IDE
"""

from flask import Flask, jsonify, request
from datetime import datetime
import os

app = Flask(__name__)

# Sample data
items = [
    {"id": 1, "name": "Item 1", "description": "First item"},
    {"id": 2, "name": "Item 2", "description": "Second item"},
    {"id": 3, "name": "Item 3", "description": "Third item"}
]

@app.route('/')
def home():
    """Home endpoint."""
    return jsonify({
        "message": "Welcome to Amazon Q IDE Python API",
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/health')
def health():
    """Health check endpoint."""
    return jsonify({
        "status": "healthy",
        "uptime": "N/A",
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/items', methods=['GET'])
def get_items():
    """Get all items."""
    return jsonify({
        "success": True,
        "data": items,
        "count": len(items)
    })

@app.route('/api/items/<int:item_id>', methods=['GET'])
def get_item(item_id):
    """Get a specific item by ID."""
    item = next((item for item in items if item["id"] == item_id), None)
    
    if not item:
        return jsonify({
            "success": False,
            "error": "Item not found"
        }), 404
    
    return jsonify({
        "success": True,
        "data": item
    })

@app.route('/api/items', methods=['POST'])
def create_item():
    """Create a new item."""
    data = request.get_json()
    
    if not data or not data.get('name') or not data.get('description'):
        return jsonify({
            "success": False,
            "error": "Name and description are required"
        }), 400
    
    new_item = {
        "id": len(items) + 1,
        "name": data["name"],
        "description": data["description"],
        "created_at": datetime.now().isoformat()
    }
    
    items.append(new_item)
    
    return jsonify({
        "success": True,
        "data": new_item
    }), 201

@app.route('/api/items/<int:item_id>', methods=['PUT'])
def update_item(item_id):
    """Update an existing item."""
    item = next((item for item in items if item["id"] == item_id), None)
    
    if not item:
        return jsonify({
            "success": False,
            "error": "Item not found"
        }), 404
    
    data = request.get_json()
    
    if data.get('name'):
        item['name'] = data['name']
    if data.get('description'):
        item['description'] = data['description']
    
    item['updated_at'] = datetime.now().isoformat()
    
    return jsonify({
        "success": True,
        "data": item
    })

@app.route('/api/items/<int:item_id>', methods=['DELETE'])
def delete_item(item_id):
    """Delete an item."""
    global items
    item = next((item for item in items if item["id"] == item_id), None)
    
    if not item:
        return jsonify({
            "success": False,
            "error": "Item not found"
        }), 404
    
    items = [item for item in items if item["id"] != item_id]
    
    return jsonify({
        "success": True,
        "message": "Item deleted successfully"
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)`;
    }

    getLambdaFunction() {
        return `import json
import boto3
from datetime import datetime

def lambda_handler(event, context):
    """
    AWS Lambda function created with Amazon Q IDE
    """
    
    try:
        # Parse the incoming event
        http_method = event.get('httpMethod', 'GET')
        path = event.get('path', '/')
        query_params = event.get('queryStringParameters') or {}
        body = event.get('body')
        
        # Initialize response
        response = {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization'
            },
            'body': ''
        }
        
        # Handle different HTTP methods
        if http_method == 'GET':
            if path == '/':
                response['body'] = json.dumps({
                    'message': 'Welcome to Amazon Q IDE Lambda API',
                    'version': '1.0.0',
                    'timestamp': datetime.now().isoformat(),
                    'requestId': context.aws_request_id
                })
            elif path == '/health':
                response['body'] = json.dumps({
                    'status': 'healthy',
                    'timestamp': datetime.now().isoformat(),
                    'memoryLimit': context.memory_limit_in_mb,
                    'remainingTime': context.get_remaining_time_in_millis()
                })
            elif path == '/items':
                # Sample items data
                items = [
                    {'id': 1, 'name': 'Item 1', 'description': 'First item'},
                    {'id': 2, 'name': 'Item 2', 'description': 'Second item'},
                    {'id': 3, 'name': 'Item 3', 'description': 'Third item'}
                ]
                
                response['body'] = json.dumps({
                    'success': True,
                    'data': items,
                    'count': len(items)
                })
            else:
                response['statusCode'] = 404
                response['body'] = json.dumps({
                    'error': 'Not found',
                    'path': path
                })
        
        elif http_method == 'POST':
            if path == '/items':
                if body:
                    try:
                        data = json.loads(body)
                        # Process the new item
                        new_item = {
                            'id': int(datetime.now().timestamp()),
                            'name': data.get('name', ''),
                            'description': data.get('description', ''),
                            'created_at': datetime.now().isoformat()
                        }
                        
                        response['body'] = json.dumps({
                            'success': True,
                            'data': new_item
                        })
                        response['statusCode'] = 201
                    except json.JSONDecodeError:
                        response['statusCode'] = 400
                        response['body'] = json.dumps({
                            'error': 'Invalid JSON in request body'
                        })
                else:
                    response['statusCode'] = 400
                    response['body'] = json.dumps({
                        'error': 'Request body is required'
                    })
            else:
                response['statusCode'] = 404
                response['body'] = json.dumps({
                    'error': 'Not found',
                    'path': path
                })
        
        elif http_method == 'OPTIONS':
            # Handle CORS preflight
            response['body'] = json.dumps({'message': 'CORS preflight'})
        
        else:
            response['statusCode'] = 405
            response['body'] = json.dumps({
                'error': 'Method not allowed',
                'method': http_method
            })
        
        return response
        
    except Exception as e:
        # Error handling
        return {
            'statusCode': 500,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'error': 'Internal server error',
                'message': str(e),
                'requestId': context.aws_request_id
            })
        }`;
    }

    getSAMTemplate(projectName) {
        return `AWSTemplateFormatVersion: '2010-09-09'
Transform: AWS::Serverless-2016-10-31
Description: '${projectName} - AWS Lambda function created with Amazon Q IDE'

Globals:
  Function:
    Timeout: 30
    Runtime: python3.9
    Environment:
      Variables:
        LOG_LEVEL: INFO

Parameters:
  Stage:
    Type: String
    Default: dev
    AllowedValues:
      - dev
      - staging
      - prod
    Description: Deployment stage

Resources:
  ${projectName}Function:
    Type: AWS::Serverless::Function
    Properties:
      CodeUri: .
      Handler: lambda_function.lambda_handler
      Description: '${projectName} Lambda function'
      Environment:
        Variables:
          STAGE: !Ref Stage
      Events:
        ApiGateway:
          Type: Api
          Properties:
            Path: /{proxy+}
            Method: ANY
        HealthCheck:
          Type: Api
          Properties:
            Path: /
            Method: GET

  # IAM Role for Lambda function
  ${projectName}Role:
    Type: AWS::IAM::Role
    Properties:
      AssumeRolePolicyDocument:
        Version: '2012-10-17'
        Statement:
          - Effect: Allow
            Principal:
              Service:
                - lambda.amazonaws.com
            Action:
              - sts:AssumeRole
      ManagedPolicyArns:
        - arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole
      Policies:
        - PolicyName: ${projectName}Policy
          PolicyDocument:
            Version: '2012-10-17'
            Statement:
              - Effect: Allow
                Action:
                  - logs:CreateLogGroup
                  - logs:CreateLogStream
                  - logs:PutLogEvents
                Resource: '*'

Outputs:
  ${projectName}Api:
    Description: "API Gateway endpoint URL"
    Value: !Sub "https://\${ServerlessRestApi}.execute-api.\${AWS::Region}.amazonaws.com/\${Stage}/"
    Export:
      Name: !Sub "\${AWS::StackName}-ApiUrl"
  
  ${projectName}Function:
    Description: "Lambda Function ARN"
    Value: !GetAtt ${projectName}Function.Arn
    Export:
      Name: !Sub "\${AWS::StackName}-FunctionArn"`
    }

    async cloneRepository(repoUrl) {
        try {
            console.log('Cloning repository:', repoUrl);
            
            // Extract repository name from URL
            const repoName = repoUrl.split('/').pop().replace('.git', '');
            const projectPath = `./projects/${repoName}`;
            
            // Simulate repository cloning
            this.currentProject = {
                name: repoName,
                path: projectPath,
                source: repoUrl,
                cloned: new Date(),
                lastOpened: new Date()
            };
            
            // Add to recent projects
            this.addToRecentProjects(this.currentProject);
            
            // Open the cloned project
            await this.ide.fileManager.openFolder(projectPath);
            
            this.ide.showSuccess(`Repository "${repoName}" cloned successfully!`);
            
        } catch (error) {
            console.error('Error cloning repository:', error);
            this.ide.showError(`Failed to clone repository: ${error.message}`);
        }
    }

    async openProject(projectPath) {
        try {
            console.log('Opening project:', projectPath);
            
            // Load project information
            const projectInfo = await this.loadProjectInfo(projectPath);
            
            this.currentProject = {
                name: projectInfo.name || projectPath.split('/').pop(),
                path: projectPath,
                opened: new Date(),
                lastOpened: new Date()
            };
            
            // Add to recent projects
            this.addToRecentProjects(this.currentProject);
            
            // Open the project
            await this.ide.fileManager.openFolder(projectPath);
            
            this.ide.showSuccess(`Project opened: ${this.currentProject.name}`);
            
        } catch (error) {
            console.error('Error opening project:', error);
            this.ide.showError(`Failed to open project: ${error.message}`);
        }
    }

    async loadProjectInfo(projectPath) {
        // Simulate loading project information
        // In a real implementation, this would read package.json, README.md, etc.
        return {
            name: projectPath.split('/').pop(),
            type: 'unknown',
            description: 'Project loaded with Amazon Q IDE'
        };
    }

    // Recent projects management
    loadRecentProjects() {
        try {
            const stored = localStorage.getItem('amazonq-ide-recent-projects');
            if (stored) {
                this.recentProjects = JSON.parse(stored);
            }
        } catch (error) {
            console.error('Error loading recent projects:', error);
            this.recentProjects = [];
        }
    }

    saveRecentProjects() {
        try {
            localStorage.setItem('amazonq-ide-recent-projects', JSON.stringify(this.recentProjects));
        } catch (error) {
            console.error('Error saving recent projects:', error);
        }
    }

    addToRecentProjects(project) {
        // Remove if already exists
        this.recentProjects = this.recentProjects.filter(p => p.path !== project.path);
        
        // Add to beginning
        this.recentProjects.unshift(project);
        
        // Keep only last 10 projects
        this.recentProjects = this.recentProjects.slice(0, 10);
        
        // Save to localStorage
        this.saveRecentProjects();
        
        // Update UI
        this.updateRecentProjectsUI();
    }

    updateRecentProjectsUI() {
        const container = document.getElementById('recent-projects');
        if (!container) return;

        if (this.recentProjects.length === 0) {
            container.innerHTML = '<div class="text-center text-secondary">No recent projects</div>';
            return;
        }

        container.innerHTML = this.recentProjects.map(project => `
            <div class="recent-project" onclick="ide.projectManager.openProject('${project.path}')">
                <div class="recent-project-name">${project.name}</div>
                <div class="recent-project-path">${project.path}</div>
                <div class="recent-project-time">${this.formatLastOpened(project.lastOpened)}</div>
            </div>
        `).join('');
    }

    formatLastOpened(date) {
        const now = new Date();
        const lastOpened = new Date(date);
        const diffMs = now - lastOpened;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
            return 'Today';
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return lastOpened.toLocaleDateString();
        }
    }

    clearRecentProjects() {
        this.recentProjects = [];
        this.saveRecentProjects();
        this.updateRecentProjectsUI();
        this.ide.showSuccess('Recent projects cleared');
    }

    // Project templates
    getAvailableTemplates() {
        return [
            { id: 'empty', name: 'Empty Project', description: 'Start with a blank project' },
            { id: 'react-app', name: 'React App', description: 'Create a new React application' },
            { id: 'node-api', name: 'Node.js API', description: 'Create a Node.js API server' },
            { id: 'python-app', name: 'Python App', description: 'Create a Python Flask application' },
            { id: 'aws-lambda', name: 'AWS Lambda', description: 'Create an AWS Lambda function' }
        ];
    }

    // Project statistics
    getProjectStats() {
        return {
            totalProjects: this.recentProjects.length,
            currentProject: this.currentProject,
            lastOpened: this.recentProjects[0]?.lastOpened || null
        };
    }
}
