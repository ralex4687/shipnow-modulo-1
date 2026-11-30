import { Router } from 'express'
import { productsController } from '../controllers/products.controller.js'

const router = Router()

router.get('/', (req, res) => productsController.getAll(req, res))
router.post('/', (req, res) => productsController.create(req, res))

export default router
