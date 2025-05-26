const { createTrialRequest, checkEmail } = require('../controllers/TrialRequestController');
const TrialRequest = require('../models/TrialRequest');

// Mock TrialRequest model
jest.mock('../models/TrialRequest');

describe('TrialRequestController', () => {
  let req;
  let res;

  beforeEach(() => {
    req = {
      body: {}
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  describe('createTrialRequest', () => {
    it('should create a trial request successfully', async () => {
      const requestData = {
        companyName: 'Test Company',
        address: 'Test Address',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@test.com'
      };

      req.body = requestData;

      const savedTrialRequest = {
        ...requestData,
        save: jest.fn().mockResolvedValue(true)
      };

      TrialRequest.mockImplementation(() => savedTrialRequest);

      await createTrialRequest(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Trial request sent successfully',
        trialRequest: savedTrialRequest
      });
    });

    it('should return error for missing company name', async () => {
      req.body = {
        address: 'Test Address',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@test.com'
      };

      await createTrialRequest(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Company name is required'
      });
    });
  });

  describe('checkEmail', () => {
    it('should validate active trial period', async () => {
      const currentDate = new Date();
      req.body = {
        registeredEmail: 'test@example.com'
      };

      TrialRequest.findOne.mockResolvedValue({
        email: 'test@example.com',
        createdAt: currentDate
      });

      await checkEmail(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Trial period is valid'
      });
    });

    it('should return error for expired trial', async () => {
      const oldDate = new Date();
      oldDate.setDate(oldDate.getDate() - 8); // 8 days ago

      req.body = {
        registeredEmail: 'test@example.com'
      };

      TrialRequest.findOne.mockResolvedValue({
        email: 'test@example.com',
        createdAt: oldDate
      });

      await checkEmail(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Trial period has expired'
      });
    });

    it('should return error for non-existing email', async () => {
      req.body = {
        registeredEmail: 'nonexistent@example.com'
      };

      TrialRequest.findOne.mockResolvedValue(null);

      await checkEmail(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: 'Email not found'
      });
    });
  });
});
