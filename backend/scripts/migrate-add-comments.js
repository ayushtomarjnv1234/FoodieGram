const { sequelize } = require('../src/db/db');
const Comment = require('../src/models/comment.model');
const Food = require('../src/models/food.model');
const User = require('../src/models/user.model');

async function migrateComments() {
    try {
        console.log('Starting comments table migration...');
        
        // Sync the Comment model with the database
        await Comment.sync({ alter: true });
        
        console.log('✅ Comments table created/updated successfully');
        console.log('✅ Migration complete!');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

// Run the migration
migrateComments();
