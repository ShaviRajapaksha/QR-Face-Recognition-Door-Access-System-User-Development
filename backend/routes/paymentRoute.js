const express = require('express');
const router = express.Router();
const { processPayment, paymentSuccess, checkPaymentIdExists } = require('../controllers/paymentController');
const validateApiToken = require('../middleware/validateApiToken');

// Payment processing route
router.post('/', processPayment);

// Payment success route
router.put('/succes/:orderId', validateApiToken, paymentSuccess);

//check existing payment is
router.get('/generateid', checkPaymentIdExists);

module.exports = router;