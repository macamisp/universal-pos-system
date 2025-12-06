const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Inventory extends Model {
        static associate(models) {
            Inventory.belongsTo(models.Shop, { foreignKey: 'shop_id' });
            Inventory.belongsTo(models.Product, { foreignKey: 'product_id' });
        }
    }
    Inventory.init({
        inventory_id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        shop_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        product_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        location_id: {
            type: DataTypes.UUID,
            allowNull: true // Optional for single-location shops
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        reserved: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0
        },
        reorder_point: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        reorder_quantity: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        }
    }, {
        sequelize,
        modelName: 'Inventory',
        tableName: 'inventory',
        underscored: true,
        indexes: [
            {
                unique: true,
                fields: ['shop_id', 'product_id', 'location_id']
            }
        ]
    });
    return Inventory;
};
