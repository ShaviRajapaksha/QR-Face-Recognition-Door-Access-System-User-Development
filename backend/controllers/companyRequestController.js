const bcrypt = require('bcrypt');
const CompanyRequest = require('../models/CompanyRequest');
const payment = require('../models/payment');

// Create Company Request
const createCompanyRequest = async (req, res) => {
  const { name, address, admins, packageType } = req.body;

  // Check for required fields
  if (!name) {
    return res.status(400).json({ error: 'Company name is required' });
  }
  if (!address) {
    return res.status(400).json({ error: 'Company address is required' });
  }
  if (!admins || !Array.isArray(admins) || admins.length === 0) {
    return res.status(400).json({ error: 'At least one admin is required' });
  }
  if (!packageType) {
    return res.status(400).json({ error: 'Company package is required' });
  }

  // Check if admins are valid
  for (const admin of admins) {
    if (!admin.firstName || !admin.lastName || !admin.email) {
      return res.status(400).json({ error: 'Admin details are incomplete' });
    }
  }

  try {
    const companyRequest = new CompanyRequest({ name, address, admins, packageType });
    await companyRequest.save();

    // Include the ObjectId in the response
    res.status(201).json({
      message: 'Company created successfully',
      companyRequest: {
        id: companyRequest._id, // ObjectId
        name: companyRequest.name,
        address: companyRequest.address,
        admins: companyRequest.admins,
        packageType: companyRequest.packageType,
      },
    });
  } catch (error) {
    console.error('Error creating company request:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { createCompanyRequest };