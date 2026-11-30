import { usersService } from '../services/users.service.js'

class UsersController {
  async getAll(req, res) {
    try {
      const users = await usersService.listActiveUsers()
      res.status(200).json({ status: 'success', data: users })
    } catch (error) {
      res.status(500).json({ status: 'error', message: error.message })
    }
  }

  async create(req, res) {
    try {
      const user = await usersService.createUser(req.body)
      res.status(201).json({ status: 'success', data: user })
    } catch (error) {
      res.status(400).json({ status: 'error', message: error.message })
    }
  }
}

export const usersController = new UsersController()
