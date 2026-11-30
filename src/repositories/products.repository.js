import { ProductModel } from '../models/product.model.js'

class ProductsRepository {
  async getAll(filter = {}) {
    return ProductModel.find(filter).select('-__v').lean()
  }

  async getById(id) {
    return ProductModel.findById(id).select('-__v').lean()
  }

  async create(data) {
    const created = await ProductModel.create(data)
    return created.toObject()
  }
}

export const productsRepository = new ProductsRepository()
