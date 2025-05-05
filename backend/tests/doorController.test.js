const { getAllDoors, getDoorByCode } = require('../controllers/doorController');

// Mock Door model
jest.mock('../models/door', () => ({
  find: jest.fn(),
  findOne: jest.fn().mockReturnThis(),
  populate: jest.fn()
}));

describe('Door Controller Tests', () => {
  let mockReq;
  let mockRes;
  let Door;

  beforeEach(() => {
    jest.clearAllMocks();
    Door = require('../models/door');
    
    mockReq = {
      user: { company: { _id: 'companyId' } },
      params: {}
    };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
  });

  describe('getAllDoors', () => {
    test('should get all doors for company', async () => {
      const mockDoors = [
        { doorCode: 'DOOR1' },
        { doorCode: 'DOOR2' }
      ];
      Door.find.mockResolvedValue(mockDoors);

      await getAllDoors(mockReq, mockRes);

      expect(Door.find).toHaveBeenCalledWith({ company: 'companyId' });
      expect(mockRes.json).toHaveBeenCalledWith(mockDoors);
    });
  });

  describe('getDoorByCode', () => {
    test('should get door by code', async () => {
      const mockDoor = { doorCode: 'DOOR1' };
      mockReq.params.doorCode = 'DOOR1';
      
      Door.findOne.mockReturnValue({
        populate: jest.fn().mockResolvedValue(mockDoor)
      });

      await getDoorByCode(mockReq, mockRes);

      expect(Door.findOne).toHaveBeenCalledWith({ doorCode: 'DOOR1' });
      expect(mockRes.json).toHaveBeenCalledWith(mockDoor);
    });
  });
});
