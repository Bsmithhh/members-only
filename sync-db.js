const { sequelize } = require('./models');

async function syncDatabase() {
    try {
        // Sync all models with the database
        await sequelize.sync({ force: false }); // force: true will drop tables and recreate them
        console.log('✅ Database tables synchronized successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error syncing database:', error);
        process.exit(1);
    }
}

syncDatabase();
