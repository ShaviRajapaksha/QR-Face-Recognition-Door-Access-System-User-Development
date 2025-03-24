const Payment = require('../models/payment');

exports.processPayment = async (req, res) => {
  const { orderId, amount, currency } = req.body;

  if (!orderId || !amount || !currency) {
    return res.status(400).json({ message: 'Order ID, amount, and currency are required' });
  }

  try {
    const payment = new Payment({
      orderId,
      amount,
      currency,
      status: 'pending'
    });

    await payment.save();

    res.status(201).json({ message: 'Payment processing', payment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.paymentSuccess = async (req, res) => {
  const orderId = req.query.order_id;
  if (!orderId) {
    return res.status(400).json({ message: 'Order ID is missing' });
  }

  try {
    const payment = await Payment.findOne({ orderId: orderId });
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    payment.status = 'completed';
    await payment.save();

    res.status(200).json({ message: 'Payment successful', orderId: orderId });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};