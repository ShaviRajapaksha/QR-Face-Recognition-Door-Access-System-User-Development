const { createCompanyRequest } = require('../controllers/companyRequestController');
const CompanyRequest = require('../models/CompanyRequest');
const User = require('../models/user');

// Set default timeout for all tests
jest.setTimeout(15000);

// Mock both CompanyRequest and User models
jest.mock('../models/CompanyRequest');
jest.mock('../models/user');

describe('Company Request Controller', () => {
    let mockRequest;
    let mockResponse;

    beforeEach(() => {
        mockRequest = {
            body: {
                name: 'Test Company',
                address: 'Test Address',
                admins: [{
                    firstName: 'John',
                    lastName: 'Doe',
                    email: 'john@test.com'
                }],
                packageType: 'premium'
            }
        };
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        // Mock User.findOne to return null (no existing user)
        User.findOne = jest.fn().mockResolvedValue(null);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('should create a company request successfully', async () => {
        const mockSavedCompany = {
            _id: 'mockId123',
            name: 'Test Company',
            address: 'Test Address',
            admins: [{
                firstName: 'John',
                lastName: 'Doe',
                email: 'john@test.com'
            }],
            packageType: 'premium'
        };

        // Mock User.findOne to return null (no existing user)
        User.findOne.mockResolvedValue(null);

        CompanyRequest.mockImplementation(function() {
            return {
                ...mockSavedCompany,
                save: jest.fn().mockResolvedValue(mockSavedCompany)
            };
        });

        await createCompanyRequest(mockRequest, mockResponse);

        expect(User.findOne).toHaveBeenCalled();
        expect(mockResponse.status).toHaveBeenCalledWith(201);
        expect(mockResponse.json).toHaveBeenCalledWith({
            message: 'Company created successfully',
            companyRequest: expect.objectContaining({
                id: mockSavedCompany._id,
                name: mockSavedCompany.name,
                address: mockSavedCompany.address,
                admins: mockSavedCompany.admins,
                packageType: mockSavedCompany.packageType
            })
        });
    });

    test('should return error if admin email already exists', async () => {
        User.findOne.mockResolvedValue({ email: 'john@test.com' });

        await createCompanyRequest(mockRequest, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(400);
        expect(mockResponse.json).toHaveBeenCalledWith({
            error: 'The email john@test.com is already in use.'
        });
    });

    test('should return error if company name is missing', async () => {
        mockRequest.body.name = '';

        await createCompanyRequest(mockRequest, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(400);
        expect(mockResponse.json).toHaveBeenCalledWith({
            error: 'Company name is required'
        });
    });

    test('should return error if address is missing', async () => {
        mockRequest.body.address = '';

        await createCompanyRequest(mockRequest, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(400);
        expect(mockResponse.json).toHaveBeenCalledWith({
            error: 'Company address is required'
        });
    });

    test('should return error if admins array is empty', async () => {
        mockRequest.body.admins = [];

        await createCompanyRequest(mockRequest, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(400);
        expect(mockResponse.json).toHaveBeenCalledWith({
            error: 'At least one admin is required'
        });
    });

    test('should return error if admin details are incomplete', async () => {
        mockRequest.body.admins = [{
            firstName: 'John'
            // missing lastName and email
        }];

        await createCompanyRequest(mockRequest, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(400);
        expect(mockResponse.json).toHaveBeenCalledWith({
            error: 'Admin details are incomplete'
        });
    });

    test('should handle server errors', async () => {
        // Mock CompanyRequest to throw error
        CompanyRequest.mockImplementation(() => {
            throw new Error('Database error');
        });

        await createCompanyRequest(mockRequest, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(500);
        expect(mockResponse.json).toHaveBeenCalledWith({
            error: 'Server error'
        });
    });
});
