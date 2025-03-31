const { createCompanyRequest } = require('../controllers/companyRequestController');
const CompanyRequest = require('../models/CompanyRequest');

// Mock CompanyRequest model
jest.mock('../models/CompanyRequest');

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

        // Mock the CompanyRequest constructor
        CompanyRequest.mockImplementation(function() {
            return {
                ...mockSavedCompany,
                save: jest.fn().mockResolvedValue(mockSavedCompany)
            };
        });

        await createCompanyRequest(mockRequest, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(201);
        expect(mockResponse.json).toHaveBeenCalledWith({
            message: 'Company created successfully',
            companyRequest: {
                id: mockSavedCompany._id,
                name: mockSavedCompany.name,
                address: mockSavedCompany.address,
                admins: mockSavedCompany.admins,
                packageType: mockSavedCompany.packageType
            }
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
        // Mock the CompanyRequest constructor to throw error on save
        CompanyRequest.mockImplementation(function() {
            return {
                save: jest.fn().mockRejectedValue(new Error('Database error'))
            };
        });

        await createCompanyRequest(mockRequest, mockResponse);

        expect(mockResponse.status).toHaveBeenCalledWith(500);
        expect(mockResponse.json).toHaveBeenCalledWith({
            error: 'Server error'
        });
    });
});
