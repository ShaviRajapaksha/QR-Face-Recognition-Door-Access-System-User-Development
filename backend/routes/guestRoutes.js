const express = require('express');
const { createCompanyRequest } = require("../controllers/companyRequestController");
const router = express.Router();

// Create Company Request
router.post('/create-company-request', createCompanyRequest)

module.exports = router;