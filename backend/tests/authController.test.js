const jwt = require('jsonwebtoken');
const { loginUser, getUserProfile } = require('../controllers/authController');
const { comparePassword } = require('../helper/auth');
const User = require('../models/user');

jest.mock('jsonwebtoken');
jest.mock('../helper/auth');
jest.mock('../models/user', () => ({
  findOne: jest.fn(),
  findById: jest.fn(),
  prototype: {
    save: jest.fn()
  }
}));

describe('Auth Controller Tests', () => {
  let mockReq;
  let mockRes;

  beforeEach(() => {
    mockReq = {
      body: {},
      user: { _id: 'testUserId' }
    };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
  });

  describe('loginUser', () => {
    test('should login user successfully', async () => {
      const mockUser = {
        _id: 'testUserId',
        email: 'test@test.com',
        firstName: 'John',
        lastName: 'Doe',
        company: { status: 'active' }
      };

      mockReq.body = { email: 'test@test.com', password: 'password123' };
      User.findOne.mockReturnValue({
        populate: jest.fn().mockResolvedValue(mockUser)
      });
      comparePassword.mockResolvedValue(true);
      jwt.sign.mockReturnValue('testToken');

      await loginUser(mockReq, mockRes);

      expect(mockRes.json).toHaveBeenCalledWith({
        token: 'testToken',
        user: expect.objectContaining({
          firstName: 'John',
          lastName: 'Doe',
          email: 'test@test.com'
        })
      });
    });

    test('should handle inactive company', async () => {
      const mockUser = {
        company: { status: 'inactive' }
      };

      mockReq.body = { email: 'test@test.com', password: 'password123' };
      User.findOne.mockReturnValue({
        populate: jest.fn().mockResolvedValue(mockUser)
      });

      await loginUser(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(401);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Your company is inactive or blocked. Please contact support.'
      });
    });

    test('should handle incorrect password', async () => {
      const mockUser = {
        company: { status: 'active' }
      };

      mockReq.body = { email: 'test@test.com', password: 'wrongpass' };
      User.findOne.mockReturnValue({
        populate: jest.fn().mockResolvedValue(mockUser)
      });
      comparePassword.mockResolvedValue(false);

      await loginUser(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(401);
      expect(mockRes.json).toHaveBeenCalledWith({
        error: 'Invalid email or password'
      });
    });

    test('should handle invalid credentials', async () => {
      mockReq.body = { email: 'test@test.com', password: 'wrongpass' };
      User.findOne.mockReturnValue({
        populate: jest.fn().mockResolvedValue(null)
      });

      await loginUser(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(401);
      expect(mockRes.json).toHaveBeenCalledWith({ error: 'User Does not exist' });
    });
  });

  describe('getUserProfile', () => {
    test('should get user profile successfully', async () => {
      const mockUser = {
        _id: 'testUserId',
        firstName: 'John',
        lastName: 'Doe',
        email: 'test@test.com'
      };

      User.findById.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        populate: jest.fn().mockResolvedValue(mockUser)
      });

      await getUserProfile(mockReq, mockRes);

      expect(mockRes.json).toHaveBeenCalledWith(mockUser);
    });

    test('should handle user not found', async () => {
      User.findById.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        populate: jest.fn().mockResolvedValue(null)
      });

      await getUserProfile(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({ error: 'User not found' });
    });
  });
});
