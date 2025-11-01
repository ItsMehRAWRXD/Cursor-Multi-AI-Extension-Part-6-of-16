import * as vscode from 'vscode';
import axios from 'axios';
import * as puppeteer from 'puppeteer';

interface GeminiSession {
    cookies: string;
    expiresAt: number;
}

export class GeminiAuth {
    private session: GeminiSession | null = null;
    private readonly SESSION_KEY = 'gemini-session';

    constructor(private context: vscode.ExtensionContext) {
        this.loadSession();
    }

    private loadSession(): void {
        const saved = this.context.globalState.get<GeminiSession>(this.SESSION_KEY);
        if (saved && saved.expiresAt > Date.now()) {
            this.session = saved;
        }
    }

    private async saveSession(session: GeminiSession): Promise<void> {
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
            await page.goto('https://gemini.google.com/app');

            await vscode.window.showInformationMessage('Login to Gemini in the browser', 'OK');

            await page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 300000 });

            const cookies = await page.cookies();
            const cookieString = cookies.map(c => `${c.name}=${c.value}`).join('; ');

            await browser.close();

            if (cookieString) {
                await this.saveSession({
                    cookies: cookieString,
                    expiresAt: Date.now() + (30 * 24 * 60 * 60 * 1000)
                });
                await vscode.window.showInformationMessage('Logged in to Gemini!');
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
            'https://gemini.google.com/api/chat',
            { prompt },
            { headers: { 'Cookie': this.session!.cookies } }
        );
        return response.data.text || 'No response';
    }

    public isLoggedIn(): boolean {
        return this.session !== null && this.session.expiresAt > Date.now();
    }

    public async logout(): Promise<void> {
        this.session = null;
        await this.context.globalState.update(this.SESSION_KEY, undefined);
    }
}
