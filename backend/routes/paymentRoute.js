const express = require('express');
const router = express.Router();
const { processPayment, paymentSuccess, checkPaymentIdExists } = require('../controllers/paymentController');

// Payment processing route
router.post('/', processPayment);

// Payment success route
router.put('/succes/:orderId', paymentSuccess);

//check existing payment is
router.get('/generateid',checkPaymentIdExists);

module.exports = router;