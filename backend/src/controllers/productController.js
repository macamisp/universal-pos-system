const productService = require('../services/productService');

exports.createProduct = async (req, res, next) => {
    try {
        // Assuming req.user.shop_id is available from authMiddleware
        // If the user is an admin/staff, they belong to a shop
        // For now, let's assume we extract shop_id from the user object attached to req
        const shopId = req.user.shop_id;

        // If shop_id is not on user (e.g. platform admin), it might be in params or body
        // But for a tenant user, it should be in their token/session

        const product = await productService.createProduct(shopId, req.body);
        res.status(201).json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

exports.getProducts = async (req, res, next) => {
    try {
        const shopId = req.user.shop_id;
        const result = await productService.getProducts(shopId, req.query);
        res.status(200).json({ success: true, ...result });
    } catch (error) {
        next(error);
    }
};

exports.getProduct = async (req, res, next) => {
    try {
        const shopId = req.user.shop_id;
        const product = await productService.getProductById(shopId, req.params.id);
        res.status(200).json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

exports.updateProduct = async (req, res, next) => {
    try {
        const shopId = req.user.shop_id;
        const product = await productService.updateProduct(shopId, req.params.id, req.body);
        res.status(200).json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

exports.deleteProduct = async (req, res, next) => {
    try {
        const shopId = req.user.shop_id;
        const result = await productService.deleteProduct(shopId, req.params.id);
        res.status(200).json({ success: true, ...result });
    } catch (error) {
        next(error);
    }
};
