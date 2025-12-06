const express = require('express');
const router = express.Router();
const pluginController = require('../controllers/pluginController');
const authMiddleware = require('../middlewares/authMiddleware');

// Public routes (or protected if needed)
router.get('/', authMiddleware, pluginController.listPlugins);
router.get('/:id', authMiddleware, pluginController.getPlugin);
router.post('/:id/install', authMiddleware, pluginController.installPlugin);

module.exports = router;
