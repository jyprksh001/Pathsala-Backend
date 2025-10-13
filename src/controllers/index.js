const express = require('express');
const router = express.Router();

// Example controller function for handling a GET request
router.get('/', (req, res) => {
    res.send('Hello, World!');
});

// Export the router to be used in the routes
module.exports = router;