require('dotenv').config({ path: './src/.env' });
const { sequelize } = require('../src/db/db');

async function run() {
  try {
    await sequelize.authenticate();
    await sequelize.query('ALTER TABLE foods ADD COLUMN IF NOT EXISTS "likeCount" INTEGER NOT NULL DEFAULT 0;');
    console.log('Migration complete: likeCount added to foods');
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

run();
