const express = require('express');
const router = express.Router();
const { paymentSuccess } = require('../controllers/paymentController');

// Payment success route
router.get('/notify', paymentSuccess);

module.exports = router;