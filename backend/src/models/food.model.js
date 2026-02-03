const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Food = sequelize.define('Food', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    video: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    foodPartnerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'foodpartners',
            key: 'id'
        }
    }
}, {
    timestamps: true,
    tableName: 'foods'
});

// Set up associations
const FoodPartner = require('./foodpartner.model');
Food.belongsTo(FoodPartner, { foreignKey: 'foodPartnerId' });
FoodPartner.hasMany(Food, { foreignKey: 'foodPartnerId' });

module.exports = Food;