const express = require('express');
const { createCompanyRequest } = require("../controllers/companyRequestController");
const { createTrialRequest, checkEmail } = require('../controllers/TrialRequestController');
const { getPlanLimitsByType, getAllPlanLimits } = require('../controllers/planLimitsController');
const validateApiToken = require('../middleware/validateApiToken');
const router = express.Router();

// Create Company Request
router.post('/create-company-request', validateApiToken, createCompanyRequest)

// Create Trial Request
router.post('/create-trial-request', createTrialRequest)

// Check email
router.post('/check-email', checkEmail)

// Public route for guests to fetch plan limits by package type
router.get('/plan-limits/:packageType', validateApiToken, getPlanLimitsByType);

// Protected routes for admins
router.get('/plan-limits', validateApiToken, getAllPlanLimits);

module.exports = router;