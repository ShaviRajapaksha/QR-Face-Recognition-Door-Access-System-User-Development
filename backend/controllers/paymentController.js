const Payment = require('../models/payment');
const CompanyRequest = require('../models/CompanyRequest');

exports.processPayment = async (req, res) => {
  try {
    const {
      paymentID,
      companyId,
      amount,
      currency,
      paymentMethod,
      billingFirstName,
      billingLastName,
      billingPhone,
      billingEmail,
      billingAddress,
      billingCity,
      billingCountry,
    } = req.body;

    const missingFields = [];
    const fields = {
      paymentID,
      companyId,
      amount,
      currency,
      paymentMethod,
      billingFirstName,
      billingLastName,
      billingPhone,
      billingEmail,
      billingAddress,
      billingCity,
      billingCountry,
    };

    for (const [key, value] of Object.entries(fields)) {
      if (!value) missingFields.push(key);
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        error: {
          code: 400,
          message: "Missing required fields",
          details: missingFields.map(field => ({
            field,
            issue: "Field is required"
          }))
        }
      });
    }

    const paymentRecord = new Payment({
      orderId: paymentID,
      companyRequestId: companyId,
      amount,
      currency,
      paymentMethod,
      billingFirstName,
      billingLastName,
      billingPhone,
      billingEmail,
      billingAddress,
      billingCity,
      billingCountry,
      createdAt: new Date(),
    });

    await paymentRecord.save(); // Save to the database

    // Respond with success
    res.status(201).json({
      message: "Payment processed successfully.",
      paymentID,
    });
  } catch (error) {
    console.error("Error processing payment:", error);
    res.status(500).json({
      error: {
        code: 500,
        message: "Internal server error.",
        details: [error.message]
      }
    });
  }
};

exports.paymentSuccess = async (req, res) => {
  const orderId = req.params.orderId; // Use req.params to get the orderId
  if (!orderId) {
    return res.status(400).json({
      error: {
        code: 400,
        message: 'Order ID is missing',
        details: [{ field: "orderId", issue: "Required in path" }]
      }
    });
  }

  try {
    // Find the payment record by orderId
    const payment = await Payment.findOne({ orderId: orderId });
    if (!payment) {
      return res.status(404).json({
        error: {
          code: 404,
          message: "Payment not found",
          details: [{ field: "orderId", issue: "No payment record found" }]
        }
      });
    }

    if (payment.status === "completed") {
      return res.status(422).json({
        error: {
          code: 422,
          message: "Payment already marked as completed",
          details: null
        }
      });
    }

    // Update the payment status to 'completed'
    payment.status = 'completed';
    await payment.save();

    // Retrieve the companyId from the payment record
    const companyId = payment.companyRequestId;

    // Update the payment attribute in the CompanyRequest model
    const companyRequest = await CompanyRequest.findOneAndUpdate(
      { _id: companyId }, // Find the company request by companyId
      { payment: true },  // Set the payment attribute to true
      { new: true }       // Return the updated document
    );

    if (!companyRequest) {
      return res.status(404).json({
        error: {
          code: 404,
          message: "Company request not found",
          details: [{ field: "companyId", issue: "Invalid company ID" }]
        }
      });
    }

    // Respond with success
    res.status(200).json({
      message: 'Payment successful and company request updated',
      orderId: orderId,
      companyId: companyId,
    });
  } catch (error) {
    console.error('Error in paymentSuccess:', error);
    res.status(500).json({
      error: {
        code: 500,
        message: "Server error",
        details: [error.message]
      }
    });
  }
};

exports.checkPaymentIdExists = async (req, res) => {
  try {
    let uniquePaymentId;
    let attempts = 0;
    const MAX_ATTEMPTS = 5;

    do {
      // Generate timestamp-based ID with random suffix
      const timestampPart = Date.now().toString(); // 13-digit timestamp
      const randomPart = Math.floor(100 + Math.random() * 900).toString(); // 3-digit random number
      uniquePaymentId = timestampPart + randomPart; // 16-digit total

      attempts++;
      
      // Safety check to prevent infinite loops
      if(attempts > MAX_ATTEMPTS) {
        throw new Error('Max attempts reached generating payment ID');
      }

    } while (await Payment.exists({ orderId: uniquePaymentId }));

    res.status(200).json({
      uniquePaymentId,
      message: 'Unique payment ID generated successfully'
    });

  } catch (error) {
    res.status(500).json({
      error: {
        code: 500,
        message: 'Failed to generate unique payment ID',
        details: [error.message]
      }
    });
  }
};
