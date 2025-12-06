const Plugin = require('../../src/core/Plugin');

class FashionShopPlugin extends Plugin {
    async onInstall(shopId) {
        console.log(`[FashionShop] Installing for shop ${shopId}...`);
        // Logic to create size/color tables would go here
    }

    async onEnable(shopId) {
        console.log(`[FashionShop] Enabling for shop ${shopId}...`);
    }
}

module.exports = FashionShopPlugin;
