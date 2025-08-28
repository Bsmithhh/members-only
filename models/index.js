const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create Sequelize instance using DATABASE_URL
const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false, // Set to console.log to see SQL queries
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

// Import model definitions
const UserModel = require('./User');
const MessageModel = require('./Message');

// Initialize models
const User = UserModel(sequelize, Sequelize.DataTypes);
const Message = MessageModel(sequelize, Sequelize.DataTypes);

// Define associations after models are initialized
User.hasMany(Message, { foreignKey: 'userId', as: 'messages' });
Message.belongsTo(User, { foreignKey: 'userId', as: 'User' });

// Initialize database connection and sync models
const initializeDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connection established successfully.');
        
        // Sync models with database
        await sequelize.sync({ alter: true });
        console.log('✅ Database models synchronized successfully.');
        
        return true;
    } catch (err) {
        console.error('❌ Database initialization failed:', err);
        return false;
    }
};

// Export the initialized models, sequelize instance, and initialization function
module.exports = {
    sequelize,
    User,
    Message,
    initializeDatabase
};
