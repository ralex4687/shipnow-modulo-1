import { productsService } from '../services/products.service.js'

class ProductsController {
  async getAll(req, res) {
    try {
      const products = await productsService.listAvailableProducts()
      res.status(200).json({ status: 'success', data: products })
    } catch (error) {
      res.status(500).json({ status: 'error', message: error.message })
    }
  }

  async create(req, res) {
    try {
      const product = await productsService.createProduct(req.body)
      res.status(201).json({ status: 'success', data: product })
    } catch (error) {
      res.status(400).json({ status: 'error', message: error.message })
    }
  }
}

export const productsController = new ProductsController()
