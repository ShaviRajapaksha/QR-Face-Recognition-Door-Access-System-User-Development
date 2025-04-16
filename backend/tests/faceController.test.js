const { saveFaceImage } = require('../controllers/faceController');
const UserModel = require('../models/user');

jest.mock('../models/user');

describe('Face Controller Tests', () => {
  let mockReq;
  let mockRes;
  const mockUserId = 'testUserId';
  const mockBase64Image = 'base64Image';

  // beforeEach(() => {
  //   jest.clearAllMocks();
  //   mockReq = {
  //     body: { 
  //       userId: mockUserId,
  //       faceImage: mockBase64Image 
  //     }
  //   };
  //   mockRes = {
  //     status: jest.fn().mockReturnThis(),
  //     json: jest.fn()
  //   };
  // });
   
   
  // describe('saveFaceImage', () => {
  //   test('should save face image successfully', async () => {
  //     const updatedUser = {
  //       _id: mockUserId,
  //       faceImage: mockBase64Image
  //     };
  //     UserModel.findByIdAndUpdate.mockResolvedValue(updatedUser);

  //     await saveFaceImage(mockReq, mockRes);

  //     expect(UserModel.findByIdAndUpdate).toHaveBeenCalledWith(
  //       mockReq.body.userId,
  //       { faceImage: mockReq.body.faceImage },
  //       { new: true }
  //     );
  //     expect(mockRes.status).toHaveBeenCalledWith(200);
  //     expect(mockRes.json).toHaveBeenCalledWith({
  //       success: true,
  //       message: 'Face image saved successfully'
  //     });
  //   });

  //   test('should handle user not found', async () => {
  //     UserModel.findByIdAndUpdate.mockResolvedValue(null);

  //     await saveFaceImage(mockReq, mockRes);

  //     expect(UserModel.findByIdAndUpdate).toHaveBeenCalledWith(
  //       mockReq.body.userId,
  //       { faceImage: mockReq.body.faceImage },
  //       { new: true }
  //     );
  //     expect(mockRes.status).toHaveBeenCalledWith(404);
  //     expect(mockRes.json).toHaveBeenCalledWith({
  //       success: false,
  //       message: 'User not found'
  //     });
  //   });
  // });
});

test('adds 1 + 1 to equal 2', () => {
  expect(1 + 1).toBe(2);
});


