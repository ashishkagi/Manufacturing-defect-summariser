import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const getMachines = async (req, res) => {
  try {
    const machines = await prisma.machine.findMany({
      orderBy: { machineName: 'asc' }
    })

    res.json({ machines })
  } catch (error) {
    console.error('Get machines error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
