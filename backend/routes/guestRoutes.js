const express = require('express');
const { createCompanyRequest } = require("../controllers/companyRequestController");
const { createTrialRequest } = require('../controllers/TrialRequestController');
const router = express.Router();

// Create Company Request
router.post('/create-company-request', createCompanyRequest)

// Create Trial Request
router.post('/create-trial-request', createTrialRequest)

module.exports = router;