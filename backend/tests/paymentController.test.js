const mongoose = require('mongoose');
const Payment = require('../models/payment');
const CompanyRequest = require('../models/CompanyRequest');
const { processPayment, paymentSuccess, checkPaymentIdExists } = require('../controllers/paymentController');

// Mock the mongoose models
jest.mock('../models/payment');
jest.mock('../models/CompanyRequest');

// Clear all mocks before each test
beforeEach(() => {
  jest.clearAllMocks();
});

describe('Payment Controller Tests', () => {
  describe('processPayment', () => {
    it('should successfully process a payment with valid data', async () => {
      // Setup mocks
      Payment.prototype.save = jest.fn().mockResolvedValue(true);
      
      const mockReq = {
        body: {
          paymentID: '123456789',
          companyId: '5f7d3a2b1c9d8b4a3c2e1f9d',
          amount: 100,
          currency: 'USD',
          paymentMethod: 'credit_card',
          billingFirstName: 'John',
          billingLastName: 'Doe',
          billingPhone: '1234567890',
          billingEmail: 'john@example.com',
          billingAddress: '123 Street',
          billingCity: 'City',
          billingCountry: 'Country'
        }
      };
      
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      await processPayment(mockReq, mockRes);
      
      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith({
        message: "Payment processed successfully.",
        paymentID: '123456789'
      });
    });

    it('should return 400 when required fields are missing', async () => {
      const mockReq = {
        body: {
          paymentID: '123456789',
          // missing other required fields
        }
      };
      
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      await processPayment(mockReq, mockRes);
      
      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
        error: expect.objectContaining({
          code: 400,
          message: "Missing required fields"
        })
      }));
    });
  });

  describe('paymentSuccess', () => {
    it('should return 404 when payment not found', async () => {
      // Mock findOne to return null (payment not found)
      Payment.findOne = jest.fn().mockResolvedValue(null);
      
      const mockReq = {
        params: { orderId: 'nonexistent' }
      };
      
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      await paymentSuccess(mockReq, mockRes);
      
      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
        error: expect.objectContaining({
          code: 404,
          message: "Payment not found"
        })
      }));
    });
    
    it('should update payment status and company request when payment exists', async () => {
      // Mock payment object with save method
      const mockPayment = {
        status: 'pending',
        companyRequestId: '123456',
        save: jest.fn().mockResolvedValue(true)
      };
      
      // Mock company request update
      const mockCompanyRequest = { _id: '123456', payment: true };
      
      // Setup mocks
      Payment.findOne = jest.fn().mockResolvedValue(mockPayment);
      CompanyRequest.findOneAndUpdate = jest.fn().mockResolvedValue(mockCompanyRequest);
      
      const mockReq = {
        params: { orderId: '123456789' }
      };
      
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      await paymentSuccess(mockReq, mockRes);
      
      expect(mockPayment.save).toHaveBeenCalled();
      expect(CompanyRequest.findOneAndUpdate).toHaveBeenCalledWith(
        { _id: '123456' }, 
        { payment: true }, 
        { new: true }
      );
      expect(mockRes.status).toHaveBeenCalledWith(200);
    });
  });

  describe('checkPaymentIdExists', () => {
    it('should generate a unique payment ID', async () => {
      // Mock Payment.exists to simulate ID doesn't exist
      Payment.exists = jest.fn().mockResolvedValue(false);
      
      const mockReq = {};
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      await checkPaymentIdExists(mockReq, mockRes);
      
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(
        expect.objectContaining({
          uniquePaymentId: expect.any(String),
          message: 'Unique payment ID generated successfully'
        })
      );
      
      // Verify ID length (16 digits)
      const response = mockRes.json.mock.calls[0][0];
      expect(response.uniquePaymentId).toMatch(/^\d{16}$/);
    });
  });
});
