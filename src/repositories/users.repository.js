import { UserModel } from '../models/user.model.js'

class UsersRepository {
  async getAll(filter = {}) {
    return UserModel.find(filter).select('-__v').lean()
  }

  async getByEmail(email) {
    return UserModel.findOne({ email }).select('-__v').lean()
  }

  async create(data) {
    const created = await UserModel.create(data)
    return created.toObject()
  }
}

export const usersRepository = new UsersRepository()
