const Payment = require('../models/payment');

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