// Set test environment variables
process.env.JWT_SECRET = 'test-secret';
process.env.NODE_ENV = 'test';

// Suppress console.log during tests
global.console = {
  ...console,
  log: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
};

// Mock mongoose
const mockMongoose = {
  Schema: function Schema() {
    return {
      pre: jest.fn().mockReturnThis(),
      set: jest.fn().mockReturnThis()
    };
  },
  model: jest.fn(),
  Types: {
    ObjectId: jest.fn(id => id)
  }
};

mockMongoose.Schema.Types = {
  ObjectId: 'ObjectId'
};

jest.mock('mongoose', () => mockMongoose);
