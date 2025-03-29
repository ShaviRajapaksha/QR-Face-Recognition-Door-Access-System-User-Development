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

module.exports = mockMongoose;
