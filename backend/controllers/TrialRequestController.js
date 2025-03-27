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
    res.status(201).json({ message: 'Trial Request send successfully', trialRequest });
  } catch (error) {
    console.error('Error creating trial request:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { createTrialRequest };