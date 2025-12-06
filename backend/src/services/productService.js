const { Product, Inventory, Shop } = require('../models');
const { Op } = require('sequelize');

exports.createProduct = async (shopId, productData) => {
    const {
        sku, name, description, category, price, cost, tax_rate,
        track_inventory, initial_stock, location_id
    } = productData;

    // Check for duplicate SKU in the same shop
    const existingProduct = await Product.findOne({
        where: { shop_id, sku }
    });

    if (existingProduct) {
        const error = new Error('Product with this SKU already exists');
        error.statusCode = 400;
        throw error;
    }

    // Create Product
    const product = await Product.create({
        shop_id,
        sku,
        name,
        description,
        category,
        price,
        cost,
        tax_rate,
        track_inventory
    });

    // Create Initial Inventory if tracking is enabled
    if (track_inventory) {
        await Inventory.create({
            shop_id,
            product_id: product.product_id,
            location_id: location_id || null, // Default location if not provided
            quantity: initial_stock || 0,
            reserved: 0
        });
    }

    return product;
};

exports.getProducts = async (shopId, query) => {
    const { page = 1, limit = 10, search, category } = query;
    const offset = (page - 1) * limit;

    const where = { shop_id: shopId, active: true };

    if (search) {
        where[Op.or] = [
            { name: { [Op.iLike]: `%${search}%` } },
            { sku: { [Op.iLike]: `%${search}%` } }
        ];
    }

    if (category) {
        where.category = category;
    }

    const { count, rows } = await Product.findAndCountAll({
        where,
        limit,
        offset,
        order: [['created_at', 'DESC']],
        include: [{ model: Inventory }] // Include inventory details
    });

    return {
        total: count,
        pages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        products: rows
    };
};

exports.getProductById = async (shopId, productId) => {
    const product = await Product.findOne({
        where: { shop_id, product_id: productId },
        include: [{ model: Inventory }]
    });

    if (!product) {
        const error = new Error('Product not found');
        error.statusCode = 404;
        throw error;
    }

    return product;
};

exports.updateProduct = async (shopId, productId, updateData) => {
    const product = await Product.findOne({
        where: { shop_id, product_id: productId }
    });

    if (!product) {
        const error = new Error('Product not found');
        error.statusCode = 404;
        throw error;
    }

    await product.update(updateData);
    return product;
};

exports.deleteProduct = async (shopId, productId) => {
    const product = await Product.findOne({
        where: { shop_id, product_id: productId }
    });

    if (!product) {
        const error = new Error('Product not found');
        error.statusCode = 404;
        throw error;
    }

    // Soft delete
    await product.update({ active: false });
    return { message: 'Product deleted successfully' };
};
