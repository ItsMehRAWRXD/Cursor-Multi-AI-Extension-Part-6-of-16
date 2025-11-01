import * as vscode from 'vscode';
import axios from 'axios';
import * as puppeteer from 'puppeteer';

interface CursorSession {
    accessToken: string;
    expiresAt: number;
}

export class CursorAuth {
    private session: CursorSession | null = null;
    private readonly SESSION_KEY = 'cursor-session';

    constructor(private context: vscode.ExtensionContext) {
        this.loadSession();
    }

    private loadSession(): void {
        const saved = this.context.globalState.get<CursorSession>(this.SESSION_KEY);
        if (saved && saved.expiresAt > Date.now()) {
            this.session = saved;
        }
    }

    private async saveSession(session: CursorSession): Promise<void> {
        this.session = session;
        await this.context.globalState.update(this.SESSION_KEY, session);
    }

    public async login(): Promise<boolean> {
        try {
            const browser = await puppeteer.launch({
                headless: false,
                defaultViewport: null,
                args: ['--start-maximized']
            });

            const page = await browser.newPage();
            await page.goto('https://cursor.com/agents');

            await vscode.window.showInformationMessage('Login to Cursor in the browser', 'OK');

            let accessToken: string | null = null;

            page.on('response', async (response) => {
                if (response.url().includes('cursor.com')) {
                    try {
                        const cookies = await page.cookies();
                        const authCookie = cookies.find(c => c.name.includes('token') || c.name.includes('auth'));
                        if (authCookie) accessToken = authCookie.value;
                    } catch (e) {}
                }
            });

            await page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 300000 });

            if (!accessToken) {
                const cookies = await page.cookies();
                const authCookie = cookies.find(c => c.name.includes('token') || c.name.includes('auth'));
                if (authCookie) accessToken = authCookie.value;
            }

            await browser.close();

            if (accessToken) {
                await this.saveSession({
                    accessToken,
                    expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000)
                });
                await vscode.window.showInformationMessage('Logged in to Cursor!');
                return true;
            }
            return false;
        } catch (error: any) {
            await vscode.window.showErrorMessage(`Login failed: ${error.message}`);
            return false;
        }
    }

    public async sendMessage(prompt: string): Promise<string> {
        if (!this.session || this.session.expiresAt < Date.now()) {
            const success = await this.login();
            if (!success) throw new Error('Login required');
        }

        const response = await axios.post(
            'https://cursor.com/api/chat',
            { message: prompt },
            { headers: { 'Authorization': `Bearer ${this.session!.accessToken}` } }
        );
        return response.data.response || 'No response';
    }

    public isLoggedIn(): boolean {
        return this.session !== null && this.session.expiresAt > Date.now();
    }

    public async logout(): Promise<void> {
        this.session = null;
        await this.context.globalState.update(this.SESSION_KEY, undefined);
    }
}
