import express from 'express';
const router = express.Router();

// Example controller function for handling a GET request
export const homeController = (req, res) => {
    res.json({ message: 'Welcome to home page' });
};

// Export the router to be used in the routes
export default router;