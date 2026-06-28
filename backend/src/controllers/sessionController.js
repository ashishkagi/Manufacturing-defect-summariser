import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const startSession = async (req, res) => {
  try {
    const { machineId, shift } = req.body

    if (!machineId || !shift) {
      return res.status(400).json({ error: 'Machine ID and shift are required' })
    }

    // Check if user has an active session
    const activeSession = await prisma.session.findFirst({
      where: {
        userId: req.userId,
        endTime: null
      }
    })

    if (activeSession) {
      return res.status(400).json({ error: 'User already has an active session' })
    }

    const session = await prisma.session.create({
      data: {
        userId: req.userId,
        machineId,
        shift
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            employeeId: true
          }
        },
        machine: {
          select: {
            id: true,
            machineCode: true,
            machineName: true
          }
        }
      }
    })

    res.status(201).json({ session })
  } catch (error) {
    console.error('Start session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const endSession = async (req, res) => {
  try {
    const { sessionId } = req.params

    const session = await prisma.session.findUnique({
      where: { id: sessionId }
    })

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if (session.userId !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to end this session' })
    }

    if (session.endTime) {
      return res.status(400).json({ error: 'Session already ended' })
    }

    const updatedSession = await prisma.session.update({
      where: { id: sessionId },
      data: { endTime: new Date() }
    })

    res.json({ session: updatedSession })
  } catch (error) {
    console.error('End session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const getSessionLogs = async (req, res) => {
  try {
    const { sessionId } = req.params

    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: {
        defectLogs: {
          include: {
            defect: true
          },
          orderBy: { timestamp: 'desc' }
        }
      }
    })

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if (session.userId !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to view this session' })
    }

    // Aggregate defects by name
    const defectSummary = {}
    session.defectLogs.forEach(log => {
      const defectName = log.defect.name
      if (!defectSummary[defectName]) {
        defectSummary[defectName] = 0
      }
      defectSummary[defectName] += log.quantity
    })

    // Sort by quantity descending
    const sortedDefects = Object.entries(defectSummary)
      .sort((a, b) => b[1] - a[1])
      .map(([name, quantity]) => ({ name, quantity }))

    res.json({
      session,
      defectSummary: sortedDefects,
      totalDefects: session.defectLogs.length
    })
  } catch (error) {
    console.error('Get session logs error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const getActiveSession = async (req, res) => {
  try {
    const session = await prisma.session.findFirst({
      where: {
        userId: req.userId,
        endTime: null
      },
      include: {
        machine: {
          select: {
            id: true,
            machineCode: true,
            machineName: true
          }
        }
      }
    })

    res.json({ session: session || null })
  } catch (error) {
    console.error('Get active session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
