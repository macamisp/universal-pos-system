const Plugin = require('../../src/core/Plugin');

class HardwareShopPlugin extends Plugin {
    async onInstall(shopId) {
        console.log(`[HardwareShop] Installing for shop ${shopId}...`);
        // Create tables for unit conversions if needed
    }

    async onEnable(shopId) {
        console.log(`[HardwareShop] Enabling for shop ${shopId}...`);
    }

    async validateStockLevels(transaction) {
        // Custom validation for bulk items (e.g. checking if 5.5 meters of wire is available)
        console.log('[HardwareShop] Validating stock for hardware items...');
    }
}

module.exports = HardwareShopPlugin;
