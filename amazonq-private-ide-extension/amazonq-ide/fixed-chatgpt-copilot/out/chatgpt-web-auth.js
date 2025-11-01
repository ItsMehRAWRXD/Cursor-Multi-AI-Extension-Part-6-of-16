"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGPTWebAuth = void 0;
const vscode = __importStar(require("vscode"));
const axios_1 = __importDefault(require("axios"));
const puppeteer = __importStar(require("puppeteer"));
class ChatGPTWebAuth {
    constructor(context) {
        this.context = context;
        this.session = null;
        this.SESSION_KEY = 'chatgpt-web-session';
        this.loadSession();
    }
    loadSession() {
        const saved = this.context.globalState.get(this.SESSION_KEY);
        if (saved && saved.expiresAt > Date.now()) {
            this.session = saved;
        }
    }
    async saveSession(session) {
        this.session = session;
        await this.context.globalState.update(this.SESSION_KEY, session);
    }
    async login() {
        try {
            const browser = await puppeteer.launch({
                headless: false,
                defaultViewport: null,
                args: ['--start-maximized']
            });
            const page = await browser.newPage();
            await page.goto('https://chat.openai.com/auth/login');
            await vscode.window.showInformationMessage('Please login to ChatGPT in the browser window. The extension will detect when you\'re logged in.', 'OK');
            let accessToken = null;
            page.on('response', async (response) => {
                const url = response.url();
                if (url.includes('chat.openai.com') && response.status() === 200) {
                    try {
                        const cookies = await page.cookies();
                        const sessionCookie = cookies.find(c => c.name === '__Secure-next-auth.session-token');
                        if (sessionCookie) {
                            accessToken = sessionCookie.value;
                        }
                    }
                    catch (e) {
                        // Ignore
                    }
                }
            });
            await page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 300000 });
            if (!accessToken) {
                const cookies = await page.cookies();
                const sessionCookie = cookies.find(c => c.name === '__Secure-next-auth.session-token');
                if (sessionCookie) {
                    accessToken = sessionCookie.value;
                }
            }
            await browser.close();
            if (accessToken) {
                await this.saveSession({
                    accessToken,
                    expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000) // 30 days
                });
                await vscode.window.showInformationMessage('Successfully logged in to ChatGPT!');
                return true;
            }
            else {
                await vscode.window.showErrorMessage('Failed to capture login session. Please try again.');
                return false;
            }
        }
        catch (error) {
            await vscode.window.showErrorMessage(`Login failed: ${error.message}`);
            return false;
        }
    }
    async sendMessage(prompt) {
        if (!this.session || this.session.expiresAt < Date.now()) {
            const shouldLogin = await vscode.window.showWarningMessage('Not logged in to ChatGPT. Would you like to login?', 'Login', 'Cancel');
            if (shouldLogin === 'Login') {
                const success = await this.login();
                if (!success) {
                    throw new Error('Login required');
                }
            }
            else {
                throw new Error('Login required');
            }
        }
        try {
            const response = await axios_1.default.post('https://chat.openai.com/backend-api/conversation', {
                action: 'next',
                messages: [{
                        id: this.generateUUID(),
                        author: { role: 'user' },
                        content: { content_type: 'text', parts: [prompt] }
                    }],
                model: 'text-davinci-002-render-sha',
                parent_message_id: this.generateUUID()
            }, {
                headers: {
                    'Authorization': `Bearer ${this.session.accessToken}`,
                    'Content-Type': 'application/json'
                }
            });
            const lines = response.data.split('\n').filter((line) => line.trim());
            const lastLine = lines[lines.length - 1];
            if (lastLine.startsWith('data: ')) {
                const data = JSON.parse(lastLine.substring(6));
                return data.message?.content?.parts?.[0] || 'No response';
            }
            return 'No response';
        }
        catch (error) {
            if (error.response?.status === 401 && this.session) {
                this.session = null;
                await this.context.globalState.update(this.SESSION_KEY, undefined);
                throw new Error('Session expired. Please login again.');
            }
            throw error;
        }
    }
    async logout() {
        this.session = null;
        await this.context.globalState.update(this.SESSION_KEY, undefined);
        await vscode.window.showInformationMessage('Logged out from ChatGPT');
    }
    isLoggedIn() {
        return this.session !== null && this.session.expiresAt > Date.now();
    }
    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
}
exports.ChatGPTWebAuth = ChatGPTWebAuth;
//# sourceMappingURL=chatgpt-web-auth.js.map