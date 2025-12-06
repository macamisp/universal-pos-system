const express = require('express');
const router = express.Router();
const authRoutes = require('./authRoutes');
const pluginRoutes = require('./pluginRoutes');
const productRoutes = require('./productRoutes');
const transactionRoutes = require('./transactionRoutes');

router.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

router.use('/auth', authRoutes);
router.use('/plugins', pluginRoutes);
router.use('/products', productRoutes);
router.use('/transactions', transactionRoutes);

module.exports = router;
