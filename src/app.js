const express = require('express');
const { loggerMiddleware, logger } = require('./utils/logger');  // Import loggerMiddleware, not logger

const app = express();

// Use loggerMiddleware instead of logger
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(loggerMiddleware);  // This is the correct way

// Basic route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

logger.info('App initialized');
module.exports = app;