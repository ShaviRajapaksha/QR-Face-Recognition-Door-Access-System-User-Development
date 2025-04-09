const { postContactUs, getContactUsByUser } = require('../controllers/contactController');

// Mock class for ContactUs
class MockContactUs {
  constructor(data) {
    Object.assign(this, data);
  }
  save = jest.fn().mockResolvedValue(this);
}

// Mock implementations
jest.mock('../models/user', () => ({
  findById: jest.fn()
}));

jest.mock('../models/contactUs', () => {
  function ContactUsModel(data) {
    return new MockContactUs(data);
  }
  return Object.assign(ContactUsModel, {
    find: jest.fn(),
    prototype: {
      save: jest.fn().mockImplementation(() => Promise.resolve({}))
    }
  });
});

describe('Contact Controller Tests', () => {
  let mockReq;
  let mockRes;
  let User;
  let ContactUs;

  beforeEach(() => {
    // Get fresh copies of mocked modules
    jest.clearAllMocks();
    User = require('../models/user');
    ContactUs = require('../models/contactUs');

    mockReq = {
      body: {},
      params: {}
    };
    mockRes = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis()
    };
  });

  describe('postContactUs', () => {
    test('should post contact message successfully', async () => {
      // Setup request data
      mockReq.body = {
        message: 'Test message',
        user: {
          objId: 'userId',
          userId: 'user123'
        }
      };

      // Setup mock responses
      const mockUserData = { _id: 'userId', company: 'companyId' };
      User.findById.mockResolvedValueOnce(mockUserData);

      await postContactUs(mockReq, mockRes);

      // Verify the correct mock was called
      expect(User.findById).toHaveBeenCalledWith('userId');
      expect(mockRes.status).toHaveBeenCalledWith(201);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: true,
        message: 'Message sent successfully.'
      });
    });

    test('should handle user not found', async () => {
      mockReq.body = {
        message: 'Test message',
        user: {
          objId: 'invalidId',
          userId: 'user123'
        }
      };

      // Setup mock
      User.findById.mockResolvedValueOnce(null);

      await postContactUs(mockReq, mockRes);

      // Verify mock calls
      expect(User.findById).toHaveBeenCalledWith('invalidId');
      expect(mockRes.status).toHaveBeenCalledWith(404);
      expect(mockRes.json).toHaveBeenCalledWith({
        success: false,
        message: 'User not found.'
      });
    });
  });

  describe('getContactUsByUser', () => {
    test('should get contact messages by user successfully', async () => {
      const userId = 'userId123';
      const mockMessages = [{ message: 'Test 1' }, { message: 'Test 2' }];
      
      mockReq.params = { userId };
      ContactUs.find.mockResolvedValueOnce(mockMessages);

      await getContactUsByUser(mockReq, mockRes);

      expect(ContactUs.find).toHaveBeenCalledWith({ 'user.objId': userId });
      expect(mockRes.status).toHaveBeenCalledWith(200);
      expect(mockRes.json).toHaveBeenCalledWith(mockMessages);
    });

    test('should handle missing userId', async () => {
      mockReq.params = { userId: undefined };

      await getContactUsByUser(mockReq, mockRes);

      expect(mockRes.status).toHaveBeenCalledWith(400);
      expect(mockRes.json).toHaveBeenCalledWith({
        message: 'Invalid or missing user objId.'
      });
    });
  });
});
