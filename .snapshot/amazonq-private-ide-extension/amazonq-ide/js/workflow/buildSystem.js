class BuildSystem {
    constructor(ide) {
        this.ide = ide;
        this.buildConfigs = new Map();
        this.buildHistory = [];
        this.detectBuildTools();
    }

    async detectBuildTools() {
        const hasPackageJson = await this.ide.fileManager.exists('package.json');
        const hasWebpack = await this.ide.fileManager.exists('webpack.config.js');
        const hasVite = await this.ide.fileManager.exists('vite.config.js');
        
        if (hasPackageJson) this.buildConfigs.set('npm', { command: 'npm run build' });
        if (hasWebpack) this.buildConfigs.set('webpack', { command: 'webpack' });
        if (hasVite) this.buildConfigs.set('vite', { command: 'vite build' });
    }

    async build(config = 'npm') {
        const buildConfig = this.buildConfigs.get(config);
        if (!buildConfig) return;

        const startTime = Date.now();
        this.showBuildProgress();

        try {
            const output = await this.ide.terminalManager.execute(buildConfig.command);
            const duration = Date.now() - startTime;
            
            this.buildHistory.push({
                config,
                status: 'success',
                duration,
                timestamp: new Date(),
                output
            });
            
            this.showBuildSuccess(duration);
        } catch (error) {
            this.buildHistory.push({
                config,
                status: 'failed',
                timestamp: new Date(),
                error: error.message
            });
            
            this.showBuildError(error);
        }
    }

    async watch(config = 'npm') {
        const buildConfig = this.buildConfigs.get(config);
        if (!buildConfig) return;

        const watchCommand = buildConfig.command.replace('build', 'watch');
        await this.ide.terminalManager.execute(watchCommand);
    }

    showBuildProgress() {
        const notification = document.createElement('div');
        notification.className = 'build-notification progress';
        notification.innerHTML = `
            <span>Building...</span>
            <div class="spinner"></div>
        `;
        document.body.appendChild(notification);
    }

    showBuildSuccess(duration) {
        const notification = document.querySelector('.build-notification');
        if (notification) {
            notification.className = 'build-notification success';
            notification.innerHTML = `Build completed in ${duration}ms`;
            setTimeout(() => notification.remove(), 3000);
        }
    }

    showBuildError(error) {
        const notification = document.querySelector('.build-notification');
        if (notification) {
            notification.className = 'build-notification error';
            notification.innerHTML = `Build failed: ${error.message}`;
        }
    }

    getBuildHistory() {
        return this.buildHistory;
    }
}

if (typeof module !== 'undefined') module.exports = BuildSystem;
