const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Like = sequelize.define('Like', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true 
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users', 
            key: 'id'
        }
    },
    foodId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'foods', 
            key: 'id'
        } 
    }
}, {
    timestamps: true,
    tableName: 'likes'
});

// Set up associations
const Food = require('./food.model');
Like.belongsTo(Food, { foreignKey: 'foodId' });
Food.hasMany(Like, { foreignKey: 'foodId' });

module.exports = Like;