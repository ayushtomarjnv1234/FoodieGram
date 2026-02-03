require('dotenv').config({ path: './src/.env' });
const { sequelize } = require('../src/db/db');
const Food = require('../src/models/food.model');
const FoodPartner = require('../src/models/foodpartner.model');
const User = require('../src/models/user.model');
const Like = require('../src/models/like.model');
const Save = require('../src/models/save.model');

async function cleanupDatabase() {
  try {
    console.log('Starting database cleanup...');
    
    // Delete in order to avoid foreign key constraints
    await Like.destroy({ where: {} });
    console.log('✓ Likes deleted');
    
    await Save.destroy({ where: {} });
    console.log('✓ Saves deleted');
    
    await Food.destroy({ where: {} });
    console.log('✓ Food items deleted');
    
    await FoodPartner.destroy({ where: {} });
    console.log('✓ Food partners deleted');
    
    await User.destroy({ where: {} });
    console.log('✓ Users deleted');
    
    console.log('✅ Database cleanup completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error cleaning up database:', error);
    process.exit(1);
  }
}

cleanupDatabase();
