const app = require('./app');
const { initializeDatabase } = require('./models');
const port = process.env.PORT || 3000;

// Initialize database before starting server
const startServer = async () => {
    try {
        // Initialize database
        const dbInitialized = await initializeDatabase();
        
        if (!dbInitialized) {
            console.error('❌ Failed to initialize database. Exiting...');
            process.exit(1);
        }
        
        // Start server
        app.listen(port, () => {
            console.log(`🚀 Members Only app is running on http://localhost:${port}`);
            console.log(`📱 Environment: ${process.env.NODE_ENV || 'development'}`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
