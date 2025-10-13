export const loggerMiddleware = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

export const authMiddleware = (req, res, next) => {
    // Placeholder for authentication logic
    next();
};