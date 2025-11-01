import axios from 'axios';

interface AIProvider {
    name: string;
    available: boolean;
}

interface AIResponse {
    provider: string;
    response: string;
    error?: string;
}

interface AggregatedResult {
    combined: string;
    individual: AIResponse[];
    summary: any;
    bestProvider?: string;
}

export class MultiAIAggregator {
    private aggregatorUrl: string;
    private providers: Map<string, AIProvider>;

    constructor(aggregatorUrl: string = 'http://localhost:3003') {
        this.aggregatorUrl = aggregatorUrl;
        this.providers = new Map();
    }

    async checkHealth(): Promise<boolean> {
        try {
            const response = await axios.get(`${this.aggregatorUrl}/health`, { timeout: 5000 });
            if (response.data.providers) {
                Object.entries(response.data.providers).forEach(([name, config]: [string, any]) => {
                    this.providers.set(name, { name: config.name, available: config.loggedIn });
                });
            }
            return true;
        } catch {
            return false;
        }
    }

    async queryAllAIs(question: string): Promise<AggregatedResult> {
        const response = await axios.post(`${this.aggregatorUrl}/api/aggregate`, 
            { question },
            { timeout: 60000 }
        );
        return response.data;
    }

    async queryAmazonQ(message: string): Promise<string> {
        const response = await axios.post(`${this.aggregatorUrl}/api/amazonq`,
            { message },
            { timeout: 30000 }
        );
        return response.data.response;
    }

    getAvailableProviders(): string[] {
        return Array.from(this.providers.entries())
            .filter(([_, provider]) => provider.available)
            .map(([name, _]) => name);
    }
}
