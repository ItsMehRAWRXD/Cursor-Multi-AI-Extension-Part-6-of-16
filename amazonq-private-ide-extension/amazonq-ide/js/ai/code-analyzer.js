class CodeAnalyzer {
    constructor(aiService) {
        this.aiService = aiService;
    }

    async explainCode(code, language) {
        const prompt = `Explain this ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``;
        return await this.aiService.query(prompt);
    }

    async detectBugs(code, language) {
        const prompt = `Find bugs and issues in this ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``;
        return await this.aiService.query(prompt);
    }

    async suggestRefactoring(code, language) {
        const prompt = `Suggest refactoring improvements for this ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``;
        return await this.aiService.query(prompt);
    }

    async generateTests(code, language) {
        const prompt = `Generate unit tests for this ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``;
        return await this.aiService.query(prompt);
    }

    async generateDocs(code, language) {
        const prompt = `Generate documentation for this ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``;
        return await this.aiService.query(prompt);
    }

    async generateFromComment(comment, language) {
        const prompt = `Generate ${language} code for: ${comment}`;
        return await this.aiService.query(prompt);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CodeAnalyzer;
}
