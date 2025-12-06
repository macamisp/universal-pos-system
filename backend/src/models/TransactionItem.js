const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class TransactionItem extends Model {
        static associate(models) {
            TransactionItem.belongsTo(models.Transaction, { foreignKey: 'transaction_id' });
            TransactionItem.belongsTo(models.Product, { foreignKey: 'product_id' });
        }
    }
    TransactionItem.init({
        item_id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        transaction_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        product_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false // Price at the time of sale
        },
        discount: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0
        },
        total: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        }
    }, {
        sequelize,
        modelName: 'TransactionItem',
        tableName: 'transaction_items',
        underscored: true
    });
    return TransactionItem;
};
