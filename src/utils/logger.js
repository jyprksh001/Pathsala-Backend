const winston = require('winston');

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: 'error.log', level: 'error' }),
        new winston.transports.File({ filename: 'combined.log' })
    ]
});

// Create Express middleware
const loggerMiddleware = (err, req, res, next) => {
    // Regular request logging
    const startTime = Date.now();

    // Add request tracking
    req.requestId = require('crypto').randomUUID();

    // Log the incoming request
    logger.info({
        message: `Incoming request ${req.method} ${req.url}`,
        requestId: req.requestId,
        method: req.method,
        url: req.url,
        query: req.query,
        headers: req.headers
    });

    // Handle response finishing
    res.on('finish', () => {
        const duration = Date.now() - startTime;
        const level = res.statusCode >= 400 ? 'error' : 'info';

        logger.log(level, {
            message: `Request completed: ${req.method} ${req.url}`,
            requestId: req.requestId,
            statusCode: res.statusCode,
            duration: `${duration}ms`,
            method: req.method,
            url: req.url
        });
    });

    // Handle errors
    res.on('error', (error) => {
        logger.error({
            message: 'Response error occurred',
            requestId: req.requestId,
            error: error.message,
            stack: error.stack,
            method: req.method,
            url: req.url
        });
    });

    // Error middleware handling
    if (err) {
        logger.error({
            message: 'Express error middleware caught an error',
            requestId: req.requestId,
            error: err.message,
            stack: err.stack,
            method: req.method,
            url: req.url
        });

        return res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            requestId: req.requestId
        });
    }

    next();
};

module.exports = { logger, loggerMiddleware };