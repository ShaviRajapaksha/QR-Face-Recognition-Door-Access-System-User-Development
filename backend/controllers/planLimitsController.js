const PlanLimits = require('../models/PlanLimits');

// Get plan limits for a specific package type
const getPlanLimitsByType = async (req, res) => {
  try {
    const { packageType } = req.params;
    
    // Validate package type
    if (!['Starter', 'Essential', 'Premium'].includes(packageType)) {
      return res.status(400).json({ message: 'Invalid package type' });
    }
    
    // Find plan limits by package type
    const planLimits = await PlanLimits.findOne({ packageType });
    
    if (!planLimits) {
      return res.status(404).json({ message: `No limits found for package type: ${packageType}` });
    }
    
    res.status(200).json(planLimits);
  } catch (error) {
    console.error('Error fetching plan limits:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all plan limits
const getAllPlanLimits = async (req, res) => {
  try {
    const planLimits = await PlanLimits.find();
    res.status(200).json(planLimits);
  } catch (error) {
    console.error('Error fetching all plan limits:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getPlanLimitsByType,
  getAllPlanLimits,
};
