const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Customer extends Model {
        static associate(models) {
            Customer.belongsTo(models.Shop, { foreignKey: 'shop_id' });
            Customer.hasMany(models.Transaction, { foreignKey: 'customer_id' });
        }
    }
    Customer.init({
        customer_id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        shop_id: {
            type: DataTypes.UUID,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING
        },
        phone: {
            type: DataTypes.STRING
        },
        address: {
            type: DataTypes.TEXT
        },
        loyalty_points: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        total_spent: {
            type: DataTypes.DECIMAL(10, 2),
            defaultValue: 0
        }
    }, {
        sequelize,
        modelName: 'Customer',
        tableName: 'customers',
        underscored: true
    });
    return Customer;
};
