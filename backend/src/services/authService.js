const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

exports.register = async (userData) => {
    const { email, password, role, first_name, last_name, shop_name, shop_id } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
        const error = new Error('User already exists');
        error.statusCode = 400;
        throw error;
    }

    let finalShopId = shop_id;

    // Create Shop if shop_name is provided and no shop_id
    if (shop_name && !shop_id) {
        const { Shop } = require('../models');
        const shop = await Shop.create({
            name: shop_name,
            slug: shop_name.toLowerCase().replace(/ /g, '-'),
            currency: 'USD'
        });
        finalShopId = shop.shop_id;
    }

    if (!finalShopId) {
        const error = new Error('Shop ID or Shop Name is required');
        error.statusCode = 400;
        throw error;
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        email,
        password_hash,
        role: role || 'admin', // Default to admin for new shop owners
        first_name,
        last_name,
        shop_id: finalShopId
    });

    // Return user without password hash
    const userResponse = user.toJSON();
    delete userResponse.password_hash;

    return userResponse;
};

exports.login = async (credentials) => {
    const { email, password } = credentials;

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }

    // Generate token
    const payload = {
        user: {
            id: user.user_id,
            role: user.role,
            shop_id: user.shop_id
        }
    };

    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET || 'default_secret_key_change_me',
        { expiresIn: '24h' }
    );

    return { token, user: { id: user.user_id, email: user.email, role: user.role, first_name: user.first_name, last_name: user.last_name } };
};
