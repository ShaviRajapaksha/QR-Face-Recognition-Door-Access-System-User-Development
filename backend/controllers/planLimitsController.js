const PlanLimits = require('../models/PlanLimits');

// Get plan limits for a specific package type
const getPlanLimitsByType = async (req, res) => {
  try {
    const { packageType } = req.params;
    
    // Define valid package types
    const validTypes = ['Starter', 'Essential', 'Premium'];
    
    // Validate package type
    if (!validTypes.includes(packageType)) {
      return res.status(400).json({
        error: {
          code: 400,
          message: 'Invalid package type',
          details: [
            {
              field: 'packageType',
              issue: `Must be one of: ${validTypes.join(', ')}`
            }
          ]
        }
      });
    }
    
    // Find plan limits by package type
    const planLimits = await PlanLimits.findOne({ packageType });
    
    if (!planLimits) {
      return res.status(404).json({
        error: {
          code: 404,
          message: `No limits found for package type: ${packageType}`,
          details: null
        }
      });
    }
    
    res.status(200).json(planLimits);
  } catch (error) {
    console.error('Error fetching plan limits:', error);
    res.status(500).json({
      error: {
        code: 500,
        message: 'Server error',
        details: [error.message]
      }
    });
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
