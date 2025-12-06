const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Shop extends Model {
        static associate(models) {
            // define association here
            Shop.hasMany(models.User, { foreignKey: 'shop_id' });
            Shop.hasMany(models.Product, { foreignKey: 'shop_id' });
            Shop.hasMany(models.Customer, { foreignKey: 'shop_id' });
            Shop.hasMany(models.Transaction, { foreignKey: 'shop_id' });
            Shop.hasMany(models.Inventory, { foreignKey: 'shop_id' });
        }
    }
    Shop.init({
        shop_id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        currency: {
            type: DataTypes.STRING,
            defaultValue: 'USD'
        },
        timezone: {
            type: DataTypes.STRING,
            defaultValue: 'UTC'
        },
        active_plugins: {
            type: DataTypes.JSONB,
            defaultValue: []
        },
        configuration: {
            type: DataTypes.JSONB,
            defaultValue: {}
        }
    }, {
        sequelize,
        modelName: 'Shop',
        tableName: 'shops',
        underscored: true,
    });
    return Shop;
};
