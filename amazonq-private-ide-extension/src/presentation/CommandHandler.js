class CommandHandler {
    constructor(ide, container) {
        this.ide = ide;
        this.container = container;
    }

    register() {
        return [
            this.ide.commands.registerCommand('amazonq.askQuestion', () => this.askQuestion()),
            this.ide.commands.registerCommand('amazonq.explainCode', () => this.explainCode()),
            this.ide.commands.registerCommand('amazonq.optimizeCode', () => this.optimizeCode()),
            this.ide.commands.registerCommand('amazonq.debugCode', () => this.debugCode()),
            this.ide.commands.registerCommand('amazonq.generateTests', () => this.generateTests()),
            this.ide.commands.registerCommand('amazonq.addComments', () => this.addComments()),
            this.ide.commands.registerCommand('amazonq.openChat', () => this.openChat()),
            this.ide.commands.registerCommand('amazonq.awsBestPractices', () => this.awsBestPractices()),
            this.ide.commands.registerCommand('amazonq.securityReview', () => this.securityReview())
        ];
    }

    async executeWithProgress(title, fn) {
        return await this.ide.window.withProgress({
            location: 'notification',
            title,
            cancellable: false
        }, fn);
    }

    async askQuestion() {
        const question = await this.ide.window.showInputBox({
            prompt: 'What would you like to ask Amazon Q?',
            placeholder: 'e.g., How do I optimize this Lambda function?',
            ignoreFocusOut: true
        });

        if (!question) return;

        await this.executeWithProgress('Amazon Q is thinking...', async () => {
            try {
                const amazonQService = this.container.get('amazonQService');
                const response = await amazonQService.ask(question);
                this.showResponse(response, 'General Question');
            } catch (error) {
                this.ide.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }

    async explainCode() {
        const editor = this.ide.window.activeTextEditor;
        if (!editor || !editor.selection) {
            this.ide.window.showErrorMessage('Please select some code first');
            return;
        }

        const selectedText = editor.document.getText(editor.selection);
        if (!selectedText) return;

        await this.executeWithProgress('Analyzing code...', async () => {
            try {
                const CodeContext = require('../domain/CodeContext');
                const codeContext = new CodeContext(
                    selectedText,
                    editor.document.languageId,
                    editor.document.fileName,
                    editor.selection
                );
                
                const amazonQService = this.container.get('amazonQService');
                const response = await amazonQService.ask('Explain this code:', codeContext);
                this.showResponse(response, 'Code Explanation');
            } catch (error) {
                this.ide.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }

    async optimizeCode() {
        const editor = this.ide.window.activeTextEditor;
        if (!editor || !editor.selection) return;

        const selectedText = editor.document.getText(editor.selection);
        if (!selectedText) return;

        await this.executeWithProgress('Optimizing code...', async () => {
            try {
                const CodeContext = require('../domain/CodeContext');
                const codeContext = new CodeContext(
                    selectedText,
                    editor.document.languageId,
                    editor.document.fileName,
                    editor.selection
                );
                
                const amazonQService = this.container.get('amazonQService');
                const response = await amazonQService.ask('Optimize this code:', codeContext);
                this.showResponse(response, 'Code Optimization');
            } catch (error) {
                this.ide.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }

    async debugCode() {
        const editor = this.ide.window.activeTextEditor;
        if (!editor || !editor.selection) return;

        const selectedText = editor.document.getText(editor.selection);
        if (!selectedText) return;

        await this.executeWithProgress('Debugging code...', async () => {
            try {
                const CodeContext = require('../domain/CodeContext');
                const codeContext = new CodeContext(
                    selectedText,
                    editor.document.languageId,
                    editor.document.fileName,
                    editor.selection
                );
                
                const amazonQService = this.container.get('amazonQService');
                const response = await amazonQService.ask('Debug this code:', codeContext);
                this.showResponse(response, 'Code Debugging');
            } catch (error) {
                this.ide.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }

    async generateTests() {
        const editor = this.ide.window.activeTextEditor;
        if (!editor || !editor.selection) return;

        const selectedText = editor.document.getText(editor.selection);
        if (!selectedText) return;

        await this.executeWithProgress('Generating tests...', async () => {
            try {
                const CodeContext = require('../domain/CodeContext');
                const codeContext = new CodeContext(
                    selectedText,
                    editor.document.languageId,
                    editor.document.fileName,
                    editor.selection
                );
                
                const amazonQService = this.container.get('amazonQService');
                const response = await amazonQService.ask('Generate unit tests:', codeContext);
                this.showResponse(response, 'Generated Tests');
            } catch (error) {
                this.ide.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }

    async addComments() {
        const editor = this.ide.window.activeTextEditor;
        if (!editor || !editor.selection) return;

        const selectedText = editor.document.getText(editor.selection);
        if (!selectedText) return;

        await this.executeWithProgress('Adding comments...', async () => {
            try {
                const CodeContext = require('../domain/CodeContext');
                const codeContext = new CodeContext(
                    selectedText,
                    editor.document.languageId,
                    editor.document.fileName,
                    editor.selection
                );
                
                const amazonQService = this.container.get('amazonQService');
                const response = await amazonQService.ask('Add detailed comments:', codeContext);
                this.showResponse(response, 'Commented Code');
            } catch (error) {
                this.ide.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }

    async awsBestPractices() {
        const editor = this.ide.window.activeTextEditor;
        if (!editor || !editor.selection) return;

        const selectedText = editor.document.getText(editor.selection);
        if (!selectedText) return;

        await this.executeWithProgress('Analyzing AWS best practices...', async () => {
            try {
                const CodeContext = require('../domain/CodeContext');
                const codeContext = new CodeContext(
                    selectedText,
                    editor.document.languageId,
                    editor.document.fileName,
                    editor.selection
                );
                
                const amazonQService = this.container.get('amazonQService');
                const response = await amazonQService.ask('Review AWS best practices:', codeContext);
                this.showResponse(response, 'AWS Best Practices');
            } catch (error) {
                this.ide.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }

    async securityReview() {
        const editor = this.ide.window.activeTextEditor;
        if (!editor || !editor.selection) return;

        const selectedText = editor.document.getText(editor.selection);
        if (!selectedText) return;

        await this.executeWithProgress('Performing security review...', async () => {
            try {
                const CodeContext = require('../domain/CodeContext');
                const codeContext = new CodeContext(
                    selectedText,
                    editor.document.languageId,
                    editor.document.fileName,
                    editor.selection
                );
                
                const amazonQService = this.container.get('amazonQService');
                const response = await amazonQService.ask('Security review:', codeContext);
                this.showResponse(response, 'Security Review');
            } catch (error) {
                this.ide.window.showErrorMessage(`Error: ${error.message}`);
            }
        });
    }

    async openChat() {
        // Implemented in ChatPanel
    }

    showResponse(response, title) {
        const panel = this.ide.window.createWebviewPanel(
            'amazonqResponse',
            title,
            'beside',
            { enableScripts: true }
        );
        
        panel.webview.html = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: system-ui; padding: 20px; line-height: 1.6; background: #1e1e1e; color: #d4d4d4; }
                    pre { background: #252526; padding: 15px; border-radius: 5px; overflow-x: auto; border: 1px solid #444; }
                    code { background: #3c3c3c; padding: 2px 6px; border-radius: 3px; }
                </style>
            </head>
            <body>${this.markdownToHtml(response)}</body>
            </html>
        `;
    }

    markdownToHtml(text) {
        return text
            .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
    }
}

module.exports = CommandHandler;
