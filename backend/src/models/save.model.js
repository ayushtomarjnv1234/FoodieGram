const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Save = sequelize.define('Save', {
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
	tableName: 'saves'
});

// Set up associations
const Food = require('./food.model');
Save.belongsTo(Food, { foreignKey: 'foodId' });
Food.hasMany(Save, { foreignKey: 'foodId' });

module.exports = Save;
