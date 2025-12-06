require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/models');
const logger = require('./src/utils/logger');
const pluginManager = require('./src/core/PluginManager');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        // Test database connection
        // await sequelize.authenticate();
        // logger.info('Database connection has been established successfully.');

        // Initialize Plugin Manager
        await pluginManager.initialize();

        app.listen(PORT, () => {
            logger.info(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        logger.error('Unable to start server:', error);
        process.exit(1);
    }
}

startServer();
