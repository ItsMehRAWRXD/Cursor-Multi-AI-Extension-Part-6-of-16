class PluginManager {
    constructor() {
        this.plugins = new Map();
        this.hooks = new Map();
    }

    async loadPlugin(pluginId, code) {
        try {
            const sandbox = { console: { log: (...args) => console.log('[Plugin]', ...args) } };
            const fn = new Function(...Object.keys(sandbox), `return (${code})`);
            const plugin = fn(...Object.values(sandbox));
            
            if (plugin.activate) await plugin.activate(this.getAPI());
            this.plugins.set(pluginId, plugin);
            return { success: true, pluginId };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    getAPI() {
        return {
            registerCommand: (name, handler) => this.registerHook('command', name, handler),
            showMessage: (msg) => console.log(msg)
        };
    }

    registerHook(type, name, handler) {
        if (!this.hooks.has(type)) this.hooks.set(type, new Map());
        this.hooks.get(type).set(name, handler);
    }

    getPlugins() {
        return Array.from(this.plugins.entries()).map(([id, plugin]) => ({
            id,
            name: plugin.name || id,
            version: plugin.version || '1.0.0'
        }));
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = PluginManager;
}
