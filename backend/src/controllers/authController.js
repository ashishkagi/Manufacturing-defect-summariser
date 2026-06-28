import { PrismaClient } from '@prisma/client'
import { hashPassword, comparePassword } from '../utils/password.js'
import { generateToken } from '../utils/jwt.js'

const prisma = new PrismaClient()

export const register = async (req, res) => {
  try {
    const { employeeId, name, password } = req.body

    if (!employeeId || !name || !password) {
      return res.status(400).json({ error: 'Employee ID, name, and password are required' })
    }

    const existingUser = await prisma.user.findUnique({
      where: { employeeId }
    })

    if (existingUser) {
      return res.status(400).json({ error: 'Employee ID already registered' })
    }

    const passwordHash = await hashPassword(password)

    const user = await prisma.user.create({
      data: {
        employeeId,
        name,
        passwordHash
      }
    })

    const token = generateToken(user.id)

    res.status(201).json({
      user: {
        id: user.id,
        employeeId: user.employeeId,
        name: user.name
      },
      token
    })
  } catch (error) {
    console.error('Register error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const login = async (req, res) => {
  try {
    const { employeeId, password } = req.body

    if (!employeeId || !password) {
      return res.status(400).json({ error: 'Employee ID and password are required' })
    }

    const user = await prisma.user.findUnique({
      where: { employeeId }
    })

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const isValidPassword = await comparePassword(password, user.passwordHash)

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = generateToken(user.id)

    res.json({
      user: {
        id: user.id,
        employeeId: user.employeeId,
        name: user.name
      },
      token
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        id: true,
        employeeId: true,
        name: true,
        createdAt: true
      }
    })

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({ user })
  } catch (error) {
    console.error('Get me error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
