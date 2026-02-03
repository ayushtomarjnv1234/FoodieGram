const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const FoodPartner = sequelize.define('FoodPartner', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    businessname: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'businessname'
    },
    ownername: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'ownername'
    },
    phonenumber: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'phonenumber'
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    timestamps: true,
    tableName: 'foodpartners',
    freezeTableName: true
});

module.exports = FoodPartner;