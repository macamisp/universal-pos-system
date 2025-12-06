const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Product extends Model {
        static associate(models) {
            Product.belongsTo(models.Shop, { foreignKey: 'shop_id' });
            Product.hasOne(models.Inventory, { foreignKey: 'product_id' });
            Product.hasMany(models.TransactionItem, { foreignKey: 'product_id' });
        }
    }
    Product.init({
        product_id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        shop_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        sku: {
            type: DataTypes.STRING,
            allowNull: false
        },
        barcode: {
            type: DataTypes.STRING
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT
        },
        category: {
            type: DataTypes.STRING
        },
        price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        cost: {
            type: DataTypes.DECIMAL(10, 2)
        },
        tax_rate: {
            type: DataTypes.DECIMAL(5, 2),
            defaultValue: 0
        },
        track_inventory: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        sequelize,
        modelName: 'Product',
        tableName: 'products',
        underscored: true,
        indexes: [
            {
                unique: true,
                fields: ['shop_id', 'sku']
            }
        ]
    });
    return Product;
};
