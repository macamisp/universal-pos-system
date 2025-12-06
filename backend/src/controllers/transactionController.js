const transactionService = require('../services/transactionService');

exports.createTransaction = async (req, res, next) => {
    try {
        const shopId = req.user.shop_id;
        const cashierId = req.user.id;

        const transactionData = {
            ...req.body,
            cashier_id: cashierId
        };

        const transaction = await transactionService.createTransaction(shopId, transactionData);
        res.status(201).json({ success: true, data: transaction });
    } catch (error) {
        next(error);
    }
};

exports.getTransactions = async (req, res, next) => {
    try {
        const shopId = req.user.shop_id;
        const result = await transactionService.getTransactions(shopId, req.query);
        res.status(200).json({ success: true, ...result });
    } catch (error) {
        next(error);
    }
};

exports.getTransaction = async (req, res, next) => {
    try {
        const shopId = req.user.shop_id;
        const transaction = await transactionService.getTransactionById(shopId, req.params.id);
        res.status(200).json({ success: true, data: transaction });
    } catch (error) {
        next(error);
    }
};
