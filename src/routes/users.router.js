import { Router } from 'express'
import { usersController } from '../controllers/users.controller.js'

const router = Router()

router.get('/', (req, res) => usersController.getAll(req, res))
router.post('/', (req, res) => usersController.create(req, res))

export default router
