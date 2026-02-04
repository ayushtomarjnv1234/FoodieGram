const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Comment = sequelize.define('Comment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    text: {
        type: DataTypes.TEXT,
        allowNull: false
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
    tableName: 'comments'
});

// Set up associations
const User = require('./user.model');
const Food = require('./food.model');

Comment.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Comment.belongsTo(Food, { foreignKey: 'foodId', as: 'food' });

User.hasMany(Comment, { foreignKey: 'userId' });
Food.hasMany(Comment, { foreignKey: 'foodId', as: 'comments' });

module.exports = Comment;
