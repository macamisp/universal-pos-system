class Plugin {
    constructor(manifest, manager) {
        this.manifest = manifest;
        this.manager = manager;
    }

    async onInstall(shopId) {
        console.log(`Plugin ${this.manifest.name} installed for shop ${shopId}`);
    }

    async onUninstall(shopId) {
        console.log(`Plugin ${this.manifest.name} uninstalled for shop ${shopId}`);
    }

    async onEnable(shopId) {
        console.log(`Plugin ${this.manifest.name} enabled for shop ${shopId}`);
    }

    async onDisable(shopId) {
        console.log(`Plugin ${this.manifest.name} disabled for shop ${shopId}`);
    }
}

module.exports = Plugin;
