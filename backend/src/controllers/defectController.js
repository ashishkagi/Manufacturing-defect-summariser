import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const getDefects = async (req, res) => {
  try {
    const defects = await prisma.defect.findMany({
      orderBy: { name: 'asc' }
    })

    res.json({ defects })
  } catch (error) {
    console.error('Get defects error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
