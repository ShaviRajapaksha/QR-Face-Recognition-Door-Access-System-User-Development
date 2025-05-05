const { updateUserName, updateUserPassword, updateUserProfilePicture, updateFaceCount, getFaceCount } = require('../controllers/userController');
const { comparePassword, hashPassword } = require('../helper/auth');

// Mock implementations
jest.mock('../models/user', () => ({
  findByIdAndUpdate: jest.fn(),
  findById: jest.fn(),
  findOne: jest.fn(),
  findOneAndUpdate: jest.fn(),
  prototype: {
    save: jest.fn()
  }
}));

jest.mock('../helper/auth', () => ({
  comparePassword: jest.fn(),
  hashPassword: jest.fn()
}));

describe('User Controller Tests', () => {
  let mockReq;
  let mockRes;
  let User;

  beforeEach(() => {
    jest.clearAllMocks();
    User = require('../models/user');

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

  describe('updateUserName', () => {
    test('should update user name successfully', async () => {
      const updatedUser = {
        firstName: 'John',
        lastName: 'Doe'
      };
      mockReq.body = updatedUser;
      User.findByIdAndUpdate.mockResolvedValue(updatedUser);

      await updateUserName(mockReq, mockRes);

      expect(User.findByIdAndUpdate).toHaveBeenCalledWith(
        'testUserId',
        updatedUser,
        { new: true }
      );
      expect(mockRes.json).toHaveBeenCalledWith(updatedUser);
    });

    test('should handle database error', async () => {
      User.findByIdAndUpdate.mockRejectedValue(new Error('DB Error'));

      await updateUserName(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(500);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Error updating user name'
      });
    });
  });

  describe('updateUserPassword', () => {
    test('should update password successfully', async () => {
      mockReq.body = {
        oldPassword: 'oldPass123',
        newPassword: 'newPass123'
      };

      const mockUser = {
        password: 'hashedOldPass',
        save: jest.fn().mockResolvedValue(true)
      };

      User.findById.mockResolvedValue(mockUser);
      comparePassword.mockResolvedValue(true);
      hashPassword.mockResolvedValue('hashedNewPass');

      await updateUserPassword(mockReq, mockRes);

      expect(comparePassword).toHaveBeenCalledWith('oldPass123', 'hashedOldPass');
      expect(hashPassword).toHaveBeenCalledWith('newPass123');
      expect(mockUser.save).toHaveBeenCalled();
      expect(mockRes.json).toHaveBeenCalledWith({
        message: 'Password updated successfully'
      });
    });

    test('should handle incorrect old password', async () => {
      mockReq.body = {
        oldPassword: 'wrongPass',
        newPassword: 'newPass123'
      };

      User.findById.mockResolvedValue({
        password: 'hashedOldPass'
      });
      comparePassword.mockResolvedValue(false);

      await updateUserPassword(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Old password is incorrect'
      });
    });
  });

  describe('updateUserProfilePicture', () => {
    test('should update profile picture successfully', async () => {
      mockReq.body = {
        userId: 'testUserId',
        profilePicture: 'newPicture.jpg'
      };

      const mockUser = {
        save: jest.fn().mockResolvedValue(true)
      };

      User.findById.mockResolvedValue(mockUser);

      await updateUserProfilePicture(mockReq, mockRes);

      expect(User.findById).toHaveBeenCalledWith('testUserId');
      expect(mockUser.save).toHaveBeenCalled();
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        message: 'Profile picture updated successfully'
      });
    });

    test('should handle missing required fields', async () => {
      mockReq.body = { userId: 'testUserId' };

      await updateUserProfilePicture(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        message: 'User ID and profile picture are required.'
      });
    });
  });

  describe('updateFaceCount', () => {
    test('should update face count successfully', async () => {
      mockReq.body = {
        userId: 'testUserId',
        faceCount: 5
      };

      const updatedUser = {
        faceCount: 5
      };

      User.findOneAndUpdate.mockResolvedValueOnce(updatedUser);

      await updateFaceCount(mockReq, mockRes);

      expect(User.findOneAndUpdate).toHaveBeenCalledWith(
        { userId: 'testUserId' },
        { faceCount: 5 },
        { new: true }
      );
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        msg: 'Face count updated',
        faceCount: 5
      });
    });

    test('should handle user not found', async () => {
      mockReq.body = {
        userId: 'nonexistentId',
        faceCount: 5
      };

      User.findOneAndUpdate.mockResolvedValue(null);

      await updateFaceCount(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        msg: 'User not found'
      });
    });
  });

  describe('getFaceCount', () => {
    test('should get face count successfully', async () => {
      mockReq.params.userId = 'testUserId';
      
      const mockUser = {
        faceCount: 5
      };

      User.findOne.mockResolvedValue(mockUser);

      await getFaceCount(mockReq, mockRes);

      expect(User.findOne).toHaveBeenCalledWith({
        userId: 'testUserId'
      });
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith({
        faceCount: 5
      });
    });

    test('should handle user not found', async () => {
      mockReq.params.userId = 'nonexistentId';
      
      User.findOne.mockResolvedValue(null);

      await getFaceCount(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        msg: 'User not found'
      });
    });
  });
});
