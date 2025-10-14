const express = require('express');
const router = express.Router();
const userController = require('../controllers/index');

router.get('/', userController);

module.exports = router;