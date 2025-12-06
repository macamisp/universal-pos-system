const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');

class PluginManager {
    constructor() {
        this.plugins = new Map(); // Loaded plugin instances
        this.manifests = new Map(); // Plugin manifests
        this.hooks = new Map(); // Registered hooks
        this.pluginsDir = path.join(__dirname, '../../plugins');
    }

    async initialize() {
        logger.info('Initializing Plugin Manager...');
        if (!fs.existsSync(this.pluginsDir)) {
            fs.mkdirSync(this.pluginsDir, { recursive: true });
        }
        await this.loadPlugins();
    }

    async loadPlugins() {
        const pluginFolders = fs.readdirSync(this.pluginsDir, { withFileTypes: true })
            .filter(dirent => dirent.isDirectory())
            .map(dirent => dirent.name);

        for (const folder of pluginFolders) {
            await this.loadPlugin(folder);
        }
    }

    async loadPlugin(folder) {
        try {
            const manifestPath = path.join(this.pluginsDir, folder, 'manifest.json');
            if (!fs.existsSync(manifestPath)) {
                logger.warn(`Plugin ${folder} missing manifest.json`);
                return;
            }

            const manifest = require(manifestPath);
            this.manifests.set(manifest.id, manifest);

            const pluginClassPath = path.join(this.pluginsDir, folder, 'plugin.js');
            if (fs.existsSync(pluginClassPath)) {
                const PluginClass = require(pluginClassPath);
                const pluginInstance = new PluginClass(manifest, this);
                this.plugins.set(manifest.id, pluginInstance);

                // Register hooks from manifest
                if (manifest.hooks) {
                    for (const [hookName, methodName] of Object.entries(manifest.hooks)) {
                        this.registerHook(hookName, pluginInstance, methodName);
                    }
                }
            }

            logger.info(`Loaded plugin: ${manifest.name} (${manifest.id})`);
        } catch (error) {
            logger.error(`Failed to load plugin ${folder}:`, error);
        }
    }

    registerHook(hookName, pluginInstance, methodName) {
        if (!this.hooks.has(hookName)) {
            this.hooks.set(hookName, []);
        }
        this.hooks.get(hookName).push({ plugin: pluginInstance, method: methodName });
    }

    async executeHook(hookName, ...args) {
        const handlers = this.hooks.get(hookName) || [];
        const results = [];

        for (const handler of handlers) {
            try {
                if (typeof handler.plugin[handler.method] === 'function') {
                    const result = await handler.plugin[handler.method](...args);
                    results.push(result);
                }
            } catch (error) {
                logger.error(`Error executing hook ${hookName} in plugin ${handler.plugin.manifest.id}:`, error);
            }
        }
        return results;
    }

    getPlugin(id) {
        return this.plugins.get(id);
    }

    getAllPlugins() {
        return Array.from(this.manifests.values());
    }
}

// Singleton instance
const pluginManager = new PluginManager();
module.exports = pluginManager;
