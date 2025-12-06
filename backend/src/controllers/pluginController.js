const pluginManager = require('../core/PluginManager');

exports.listPlugins = (req, res) => {
    const plugins = pluginManager.getAllPlugins();
    res.json({ success: true, count: plugins.length, data: plugins });
};

exports.getPlugin = (req, res) => {
    const plugin = pluginManager.manifests.get(req.params.id);
    if (!plugin) {
        return res.status(404).json({ success: false, message: 'Plugin not found' });
    }
    res.json({ success: true, data: plugin });
};

// Placeholder for install/enable/disable logic
// In a real implementation, this would update the Shop's active_plugins list in DB
exports.installPlugin = async (req, res) => {
    const { id } = req.params;
    // Mock logic
    res.json({ success: true, message: `Plugin ${id} installed successfully` });
};
