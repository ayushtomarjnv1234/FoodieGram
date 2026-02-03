//start server
require('dotenv').config({ path: './src/.env' });
const app=require('./src/app');
const { connectDB, sequelize } = require('./src/db/db');

connectDB().then(async () => {
    await sequelize.sync();

    app.listen(3000,()=>{
        console.log("server is running on port 3000");
    });
});