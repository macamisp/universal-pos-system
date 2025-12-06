const fs = require('fs');
const path = require('path');
const logger = require('../utils/logger');

class PluginManager {
    constructor() {
        this.plugins = new Map();
        this.pluginsDir = path.join(__dirname, '../../plugins');
    }

    loadPlugins() {
        logger.info('Loading plugins...');
        if (!fs.existsSync(this.pluginsDir)) {
            logger.warn('Plugins directory not found.');
            return;
        }

        const pluginFolders = fs.readdirSync(this.pluginsDir);

        for (const folder of pluginFolders) {
            const pluginPath = path.join(this.pluginsDir, folder);
            const manifestPath = path.join(pluginPath, 'manifest.json');

            if (fs.existsSync(manifestPath)) {
                try {
                    const manifest = require(manifestPath);
                    this.plugins.set(manifest.id, {
                        manifest,
                        path: pluginPath,
                        active: false
                    });
                    logger.info(`Discovered plugin: ${manifest.name} (${manifest.id})`);
                } catch (error) {
                    logger.error(`Failed to load plugin manifest for ${folder}`, error);
                }
            }
        }
    }

    getPlugin(id) {
        return this.plugins.get(id);
    }

    getAllPlugins() {
        return Array.from(this.plugins.values());
    }
}

module.exports = new PluginManager();
