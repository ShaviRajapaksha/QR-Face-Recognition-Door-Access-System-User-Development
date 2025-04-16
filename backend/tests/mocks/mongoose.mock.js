class MongooseModelMock {
  constructor(data) {
    Object.assign(this, data);
    this.save = jest.fn().mockResolvedValue(this);
  }

  static find = jest.fn();
  static findOne = jest.fn();
  static findById = jest.fn();
  static findByIdAndUpdate = jest.fn();
  static findOneAndUpdate = jest.fn();
  static populate = jest.fn();
}

module.exports = MongooseModelMock;
