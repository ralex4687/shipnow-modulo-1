import { USER_ROLES } from '../constants/index.js'
import { usersRepository } from '../repositories/users.repository.js'

class UsersService {
  async listActiveUsers() {
    return usersRepository.getAll({ isActive: true })
  }

  async createUser(payload) {
    const normalizedEmail = payload.email?.trim().toLowerCase()
    const existing = await usersRepository.getByEmail(normalizedEmail)
    if (existing) {
      throw new Error('El email ya se encuentra registrado')
    }

    const allowedRoles = Object.values(USER_ROLES)
    const role = payload.role && allowedRoles.includes(payload.role)
      ? payload.role
      : USER_ROLES.CUSTOMER

    return usersRepository.create({
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: normalizedEmail,
      role,
      isActive: true
    })
  }
}

export const usersService = new UsersService()
