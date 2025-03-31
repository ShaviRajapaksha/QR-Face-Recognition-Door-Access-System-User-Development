const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const Payment = require('../models/payment');
const CompanyRequest = require('../models/CompanyRequest');
const { processPayment, paymentSuccess, checkPaymentIdExists } = require('../controllers/paymentController');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

beforeEach(async () => {
  await Payment.deleteMany({});
  await CompanyRequest.deleteMany({});
});

describe('Payment Controller Tests', () => {
  describe('processPayment', () => {
    it('should successfully process a payment with valid data', async () => {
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
      expect(mockRes.json).toHaveBeenCalledWith({
        error: "All fields are required."
      });
    });
  });

  describe('paymentSuccess', () => {

    it('should return 404 when payment not found', async () => {
      const mockReq = {
        params: { orderId: 'nonexistent' }
      };
      
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      await paymentSuccess(mockReq, mockRes);
      
      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        message: 'Payment not found'
      });
    });
  });

  describe('checkPaymentIdExists', () => {
    it('should generate a unique payment ID', async () => {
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
