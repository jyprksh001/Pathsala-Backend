const express = require('express');
const { loggerMiddleware, logger } = require('./utils/logger');  // Import loggerMiddleware, not logger
const indexRouter = require('./routes/index');
const app = express();

// Use loggerMiddleware instead of logger
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(loggerMiddleware);  // This is the correct way

app.use('/', indexRouter);


logger.info('App initialized');
module.exports = app;