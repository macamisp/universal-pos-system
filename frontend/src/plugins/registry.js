/**
 * Plugin Registry
 * Manages the registration and initialization of plugins in the ProSystem.
 */

class PluginRegistry {
  constructor() {
    this.plugins = new Map();
  }

  /**
   * Register a new plugin
   * @param {string} name - Unique name of the plugin
   * @param {object} plugin - Plugin object containing init function and metadata
   */
  register(name, plugin) {
    if (this.plugins.has(name)) {
      console.warn(`Plugin ${name} is already registered.`);
      return;
    }
    this.plugins.set(name, plugin);
    console.log(`Plugin ${name} registered.`);
  }

  /**
   * Initialize all registered plugins
   * @param {object} context - Application context to pass to plugins
   */
  initializeAll(context) {
    this.plugins.forEach((plugin, name) => {
      if (typeof plugin.init === 'function') {
        try {
          plugin.init(context);
          console.log(`Plugin ${name} initialized.`);
        } catch (error) {
          console.error(`Failed to initialize plugin ${name}:`, error);
        }
      }
    });
  }

  getPlugin(name) {
    return this.plugins.get(name);
  }
}

export const pluginRegistry = new PluginRegistry();
