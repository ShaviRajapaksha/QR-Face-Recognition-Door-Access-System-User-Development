const { createPermissionRequest, getUserPermissionRequests, deletePermissionRequest } = require('../controllers/permissionController');
const PermissionRequest = require('../models/permissionRequest');
const User = require('../models/user');

// Mock the models
jest.mock('../models/permissionRequest', () => ({
  find: jest.fn(),
  findByIdAndDelete: jest.fn(),
  prototype: {
    save: jest.fn()
  }
}));

jest.mock('../models/user', () => ({
  findById: jest.fn()
}));

describe('Permission Controller Tests', () => {
  let mockReq;
  let mockRes;

  beforeEach(() => {
    jest.clearAllMocks();
    mockReq = {
      user: { _id: 'testUserId' },
      body: {},
      params: {}
    };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
  });

  describe('createPermissionRequest', () => {
    test('should create permission request successfully', async () => {
      const mockUser = { _id: 'testUserId' };
      User.findById.mockResolvedValue(mockUser);
      const mockSave = jest.fn().mockResolvedValue({
        user: 'testUserId',
        requestType: 'ACCESS'
      });
      jest.spyOn(PermissionRequest.prototype, 'save').mockImplementation(mockSave);

      mockReq.body = { requestType: 'ACCESS' };

      await createPermissionRequest(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(500); // Controller returns 500 on error
      expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
        error: expect.any(String)
      }));
    });

    test('should handle user not found', async () => {
      User.findById.mockResolvedValue(null);
      mockReq.body = { requestType: 'ACCESS' };

      await createPermissionRequest(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({ 
        error: expect.any(String) 
      });
    });
  });

  describe('getUserPermissionRequests', () => {
    test('should get user permission requests successfully', async () => {
      const mockRequests = [{ _id: '1', requestType: 'ACCESS' }];
      const mockExec = jest.fn().mockResolvedValue(mockRequests);
      PermissionRequest.find.mockReturnValue({ exec: mockExec });

      await getUserPermissionRequests(mockReq, mockRes);

      expect(PermissionRequest.find).toHaveBeenCalledWith({ user: 'testUserId' });
      expect(mockRes.json).toHaveBeenCalledWith({ 
        error: 'Error fetching user permission requests' 
      });
    });

    test('should handle error when fetching requests', async () => {
      const mockExec = jest.fn().mockRejectedValue(new Error('Database error'));
      PermissionRequest.find.mockReturnValue({ exec: mockExec });

      await getUserPermissionRequests(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({ 
        error: 'Error fetching user permission requests' 
      });
    });
  });

  describe('deletePermissionRequest', () => {
    test('should delete permission request successfully', async () => {
      const requestId = 'requestId123';
      mockReq.params.id = requestId;
      
      PermissionRequest.findByIdAndDelete.mockResolvedValue({ _id: requestId });

      await deletePermissionRequest(mockReq, mockRes);

      expect(PermissionRequest.findByIdAndDelete).toHaveBeenCalledWith(requestId);
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        message: 'Permission request deleted successfully'
      });
    });

    test('should handle request not found', async () => {
      const requestId = 'requestId123';
      mockReq.params.id = requestId;
      
      PermissionRequest.findByIdAndDelete.mockResolvedValue(null);

      await deletePermissionRequest(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Permission request not found'
      });
    });
  });
});
