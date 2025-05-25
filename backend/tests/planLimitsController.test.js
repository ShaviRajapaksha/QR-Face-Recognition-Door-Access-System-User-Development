const { getPlanLimitsByType, getAllPlanLimits } = require('../controllers/planLimitsController');
const PlanLimits = require('../models/PlanLimits');

// Mock PlanLimits model
jest.mock('../models/PlanLimits');

describe('Plan Limits Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    req = {
      params: {},
      body: {}
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    jest.clearAllMocks();
  });

  describe('getPlanLimitsByType', () => {
    it('should return plan limits for valid package type', async () => {
      // Mock data
      const planLimitsData = {
        packageType: 'Starter',
        maxUsers: 10,
        maxDevices: 5,
        features: ['basic', 'standard']
      };

      // Setup request params
      req.params = { packageType: 'Starter' };

      // Mock database response
      PlanLimits.findOne = jest.fn().mockResolvedValue(planLimitsData);

      // Execute controller
      await getPlanLimitsByType(req, res);

      // Assertions
      expect(PlanLimits.findOne).toHaveBeenCalledWith({ packageType: 'Starter' });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(planLimitsData);
    });

    it('should return 404 when plan limits not found for package type', async () => {
      // Setup request params
      req.params = { packageType: 'Starter' };

      // Mock database response - no data found
      PlanLimits.findOne = jest.fn().mockResolvedValue(null);

      // Execute controller
      await getPlanLimitsByType(req, res);

      // Assertions
      expect(PlanLimits.findOne).toHaveBeenCalledWith({ packageType: 'Starter' });
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        error: {
          code: 404,
          message: 'No limits found for package type: Starter',
          details: null
        }
      });
    });

    it('should return 400 for invalid package type', async () => {
      // Setup request with invalid package type
      req.params = { packageType: 'InvalidType' };

      // Execute controller
      await getPlanLimitsByType(req, res);

      // Assertions
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        error: {
          code: 400,
          message: 'Invalid package type',
          details: expect.any(Array)
        }
      });
    });

    it('should return 500 on server error', async () => {
      // Setup request params
      req.params = { packageType: 'Starter' };

      // Mock database error
      const errorMessage = 'Database connection failed';
      PlanLimits.findOne = jest.fn().mockRejectedValue(new Error(errorMessage));

      // Execute controller
      await getPlanLimitsByType(req, res);

      // Assertions
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: {
          code: 500,
          message: 'Server error',
          details: [errorMessage]
        }
      });
    });
  });

  describe('getAllPlanLimits', () => {
    it('should return all plan limits', async () => {
      // Mock data
      const planLimitsList = [
        {
          packageType: 'Starter',
          maxUsers: 10,
          maxDevices: 5
        },
        {
          packageType: 'Essential',
          maxUsers: 25,
          maxDevices: 10
        },
        {
          packageType: 'Premium',
          maxUsers: 50,
          maxDevices: 20
        }
      ];

      // Mock database response
      PlanLimits.find = jest.fn().mockResolvedValue(planLimitsList);

      // Execute controller
      await getAllPlanLimits(req, res);

      // Assertions
      expect(PlanLimits.find).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(planLimitsList);
    });

    it('should return 500 on server error', async () => {
      // Mock database error
      const errorMessage = 'Database connection failed';
      PlanLimits.find = jest.fn().mockRejectedValue(new Error(errorMessage));

      // Execute controller
      await getAllPlanLimits(req, res);

      // Assertions
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Server error',
        error: errorMessage
      });
    });
  });
});
