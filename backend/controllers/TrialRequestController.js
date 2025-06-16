const TrialRequest = require('../models/TrialRequest');

// Create Company Request
const createTrialRequest = async (req, res) => {
  const { companyName, address, firstName, lastName, email } = req.body;

  // Check for required fields
  if (!companyName) {
    return res.status(400).json({ error: 'Company name is required' });
  }
  if (!address) {
    return res.status(400).json({ error: 'Company address is required' });
  }
  if (!firstName || !lastName || !email) {
    return res.status(400).json({ error: "User's details are incomplete" });
  }

  try {
    const trialRequest = new TrialRequest({ companyName, address, firstName, lastName, email });
    await trialRequest.save();
    res.status(201).json({
      message: 'Trial request sent successfully',
      trialRequest
    });
  } catch (error) {
    console.error('Error creating trial request:', error);
    res.status(500).json({
      error: {
        code: 500,
        message: 'Server error',
        details: [error.message]
      }
    });
  }
};

const checkEmail = async (req, res) => {
  const { registeredEmail } = req.body; // The email sent in the request body

  try {
    // Find the trial request by email
    const trialRequest = await TrialRequest.findOne({ email: registeredEmail });

    if (!trialRequest) {
      return res.status(404).json({ error: 'Email not found' });
    }

    // Get the createdAt date
    const createdDate = trialRequest.createdAt;  // Correct reference to the createdAt field

    console.log('Created date:', createdDate); // Log the created date for debugging

    // Add 7 days to the created date (7 days in milliseconds)
    const trialEndDate = new Date(createdDate).getTime() + 7 * 24 * 60 * 60 * 1000;

    // Get today's date
    const today = new Date().getTime();

    // Check if the trial period has expired
    if (today > trialEndDate) {
      return res.status(400).json({ error: 'Trial period has expired' });
    }

    // If the trial is still valid
    return res.status(200).json({ message: 'Trial period is valid' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Something went wrong' });
  }
};


module.exports = { createTrialRequest, checkEmail };