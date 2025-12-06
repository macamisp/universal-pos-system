const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Transaction extends Model {
        static associate(models) {
            Transaction.belongsTo(models.Shop, { foreignKey: 'shop_id' });
            Transaction.belongsTo(models.User, { foreignKey: 'cashier_id', as: 'cashier' });
            Transaction.belongsTo(models.Customer, { foreignKey: 'customer_id' });
            Transaction.hasMany(models.TransactionItem, { foreignKey: 'transaction_id', as: 'items' });
        }
    }
    Transaction.init({
        transaction_id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        shop_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        transaction_number: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        customer_id: {
            type: DataTypes.UUID,
            allowNull: true
        },
        cashier_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        subtotal: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        tax: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        discount: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0
        },
        total: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        status: {
            type: DataTypes.STRING,
            defaultValue: 'completed' // completed, pending, voided, refunded
        },
        payment_method: {
            type: DataTypes.STRING,
            allowNull: false // cash, card, etc.
        }
    }, {
        sequelize,
        modelName: 'Transaction',
        tableName: 'transactions',
        underscored: true
    });
    return Transaction;
};
