const express = require('express');
const router = express.Router();
const { processPayment, paymentSuccess } = require('../controllers/paymentController');

// Payment processing route
router.post('/process', processPayment);

// Payment success route
router.get('/notify', paymentSuccess);

module.exports = router;