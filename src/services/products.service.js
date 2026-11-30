import { PRODUCT_STATUS } from '../constants/index.js'
import { productsRepository } from '../repositories/products.repository.js'

class ProductsService {
  async listAvailableProducts() {
    const products = await productsRepository.getAll({
      status: PRODUCT_STATUS.AVAILABLE
    })
    return products.filter((item) => item.stock > 0)
  }

  async createProduct(payload) {
    const stock = Number(payload.stock ?? 0)
    const status =
      stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK

    return productsRepository.create({
      title: payload.title,
      price: payload.price,
      stock,
      status
    })
  }
}

export const productsService = new ProductsService()
