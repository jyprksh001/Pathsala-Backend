require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/database');
const { logger } = require('./utils/logger');

const PORT = process.env.PORT || 3000;

// Connect to MongoDB before starting the server
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            logger.info(`Server running on port ${PORT}`);
        });
    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    logger.error('Unhandled Promise Rejection:', err);
    // Close server & exit process
    process.exit(1);
});