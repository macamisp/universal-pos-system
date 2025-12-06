const { Transaction, TransactionItem, Product, Inventory, User, Customer, sequelize } = require('../models');

exports.createTransaction = async (shopId, transactionData) => {
    const {
        items, customer_id, cashier_id, payment_method,
        discount = 0, tax_rate = 0
    } = transactionData;

    const t = await sequelize.transaction();

    try {
        let subtotal = 0;
        const transactionItems = [];

        // Process items
        for (const item of items) {
            const product = await Product.findOne({
                where: { shop_id, product_id: item.product_id },
                transaction: t
            });

            if (!product) {
                throw new Error(`Product ${item.product_id} not found`);
            }

            // Check inventory
            if (product.track_inventory) {
                const inventory = await Inventory.findOne({
                    where: { shop_id, product_id: item.product_id },
                    transaction: t
                });

                if (!inventory || inventory.quantity < item.quantity) {
                    throw new Error(`Insufficient stock for product ${product.name}`);
                }

                // Deduct inventory
                await inventory.decrement('quantity', { by: item.quantity, transaction: t });
            }

            const itemTotal = item.quantity * product.price; // Basic calculation, can add item-level discount
            subtotal += itemTotal;

            transactionItems.push({
                product_id: item.product_id,
                quantity: item.quantity,
                price: product.price,
                total: itemTotal
            });
        }

        // Calculate totals
        const taxAmount = subtotal * (tax_rate / 100);
        const total = subtotal + taxAmount - discount;

        // Create Transaction
        const transaction = await Transaction.create({
            shop_id,
            transaction_number: `TRX-${Date.now()}`, // Simple generation
            customer_id: customer_id || null,
            cashier_id,
            subtotal,
            tax: taxAmount,
            discount,
            total,
            payment_method,
            status: 'completed'
        }, { transaction: t });

        // Create Transaction Items
        for (const item of transactionItems) {
            await TransactionItem.create({
                transaction_id: transaction.transaction_id,
                ...item
            }, { transaction: t });
        }

        // Update Customer stats if applicable
        if (customer_id) {
            const customer = await Customer.findByPk(customer_id, { transaction: t });
            if (customer) {
                await customer.increment('total_spent', { by: total, transaction: t });
                // Add loyalty points logic here
            }
        }

        await t.commit();
        return transaction;

    } catch (error) {
        await t.rollback();
        throw error;
    }
};

exports.getTransactions = async (shopId, query) => {
    const { page = 1, limit = 20 } = query;
    const offset = (page - 1) * limit;

    const { count, rows } = await Transaction.findAndCountAll({
        where: { shop_id },
        limit,
        offset,
        order: [['created_at', 'DESC']],
        include: [
            { model: User, as: 'cashier', attributes: ['first_name', 'last_name'] },
            { model: Customer, attributes: ['name'] }
        ]
    });

    return {
        total: count,
        pages: Math.ceil(count / limit),
        currentPage: parseInt(page),
        transactions: rows
    };
};

exports.getTransactionById = async (shopId, transactionId) => {
    const transaction = await Transaction.findOne({
        where: { shop_id, transaction_id: transactionId },
        include: [
            { model: TransactionItem, include: [Product] },
            { model: User, as: 'cashier', attributes: ['first_name', 'last_name'] },
            { model: Customer }
        ]
    });

    if (!transaction) {
        throw new Error('Transaction not found');
    }

    return transaction;
};
