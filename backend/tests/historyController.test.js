const { createHistory, getHistory, updateExitTime } = require('../controllers/historyController');
const History = require('../models/history');
const User = require('../models/user');

// Update mock implementations
jest.mock('../models/history', () => {
  const mockSave = jest.fn().mockResolvedValue({});
  return jest.fn().mockImplementation((data) => ({
    ...data,
    save: mockSave
  }));
});

jest.mock('../models/user', () => ({
  findOne: jest.fn()
}));

describe('History Controller Tests', () => {
  let mockReq;
  let mockRes;
  const mockUserId = 'testUserId';

  beforeEach(() => {
    jest.clearAllMocks();
    mockReq = {
      body: {
        userId: mockUserId,
        entryTime: new Date(),
        doorId: 'testDoorId'
      }
    };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };

    const mockHistoryData = {
      _id: 'testHistoryId',
      ...mockReq.body,
      user: mockUserId
    };

    // Set up History mock methods
    History.find = jest.fn().mockReturnValue({ 
      sort: jest.fn().mockResolvedValue([mockHistoryData]) 
    });
    History.findOneAndUpdate = jest.fn().mockResolvedValue(mockHistoryData);
  });

  // describe('createHistory', () => {
  //   test('should create history successfully', async () => {
  //     const mockUser = { 
  //       _id: mockUserId,
  //       userId: mockUserId
  //     };

  //     const mockHistoryData = {
  //       _id: 'testHistoryId',
  //       userId: mockUserId,
  //       user: mockUser._id,
  //       entryTime: mockReq.body.entryTime,
  //       doorId: mockReq.body.doorId
  //     };

  //     User.findOne.mockResolvedValueOnce(mockUser);
  //     History.prototype.save.mockResolvedValueOnce(mockHistoryData);

  //     await createHistory(mockReq, mockRes);

  //     expect(User.findOne).toHaveBeenCalledWith({ userId: mockUserId });
  //     expect(History.prototype.save).toHaveBeenCalled();
  //     expect(mockRes.status).toHaveBeenCalledWith(201);
  //     expect(mockRes.json).toHaveBeenCalledWith({
  //       success: true,
  //       message: 'History created successfully',
  //       history: expect.objectContaining(mockHistoryData)
  //     });
  //   });

  //   test('should handle missing required fields', async () => {
  //     mockReq.body = { doorCode: 'DOOR123' };

  //     await createHistory(mockReq, mockRes);

  //     expect(mockRes.status).toHaveBeenCalledWith(400);
  //     expect(mockRes.json).toHaveBeenCalledWith({
  //       success: false,
  //       message: 'All fields are required.'
  //     });
  //   });
  // });

  describe('getHistory', () => {
    test('should get user history successfully', async () => {
      const mockHistory = [{ doorCode: 'DOOR1' }];
      mockReq.query = { userId: mockUserId };
      
      const mockUser = { _id: mockUserId };
      User.findOne.mockResolvedValueOnce(mockUser);
      History.find.mockReturnValue({ 
        sort: jest.fn().mockResolvedValue(mockHistory) 
      });

      await getHistory(mockReq, mockRes);

      expect(History.find).toHaveBeenCalledWith({ user: mockUser._id });
      expect(mockRes.json).toHaveBeenCalledWith(mockHistory);
    });

    test('should handle missing userId', async () => {
      mockReq.query = {};

      await getHistory(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'User ID is required.'
      });
    });
  });

  describe('updateExitTime', () => {
    test('should update exit time successfully', async () => {
      const mockUser = { _id: 'userId' };
      const updatedHistory = { doorCode: 'DOOR1', exitTime: new Date() };

      mockReq.body = {
        userId: 'testUserId',
        exitTime: new Date()
      };

      User.findOne.mockResolvedValue(mockUser);
      History.findOneAndUpdate.mockResolvedValue(updatedHistory);

      await updateExitTime(mockReq, mockRes);

      expect(History.findOneAndUpdate).toHaveBeenCalled();
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        message: 'Exit time updated successfully!',
        updatedHistory
      });
    });

    test('should handle missing required fields', async () => {
      mockReq.body = { userId: 'testUserId' };

      await updateExitTime(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'User ID and exitTime are required.'
      });
    });
  });
});
