import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const logDefect = async (req, res) => {
  try {
    const { sessionId, defectId, quantity, severity, note } = req.body

    if (!sessionId || !defectId || !severity) {
      return res.status(400).json({ error: 'Session ID, defect ID, and severity are required' })
    }

    // Verify session belongs to user
    const session = await prisma.session.findUnique({
      where: { id: sessionId }
    })

    if (!session) {
      return res.status(404).json({ error: 'Session not found' })
    }

    if (session.userId !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to log to this session' })
    }

    if (session.endTime) {
      return res.status(400).json({ error: 'Cannot log to ended session' })
    }

    const defectLog = await prisma.defectLog.create({
      data: {
        sessionId,
        defectId,
        quantity: quantity || 1,
        severity,
        note: note || null
      },
      include: {
        defect: true
      }
    })

    res.status(201).json({ defectLog })
  } catch (error) {
    console.error('Log defect error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const getRecentLogs = async (req, res) => {
  try {
    const logs = await prisma.defectLog.findMany({
      where: {
        session: {
          userId: req.userId
        }
      },
      include: {
        defect: true,
        session: {
          include: {
            machine: true
          }
        }
      },
      orderBy: { timestamp: 'desc' },
      take: 50
    })

    res.json({ logs })
  } catch (error) {
    console.error('Get recent logs error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const syncOfflineLogs = async (req, res) => {
  try {
    const { logs } = req.body

    if (!Array.isArray(logs)) {
      return res.status(400).json({ error: 'Logs must be an array' })
    }

    const syncedLogs = []

    for (const log of logs) {
      try {
        const created = await prisma.defectLog.create({
          data: {
            sessionId: log.sessionId,
            defectId: log.defectId,
            quantity: log.quantity,
            severity: log.severity,
            note: log.note,
            timestamp: new Date(log.timestamp),
            synced: true
          },
          include: {
            defect: true
          }
        })
        syncedLogs.push(created)
      } catch (error) {
        console.error('Failed to sync log:', error)
      }
    }

    res.json({
      synced: syncedLogs.length,
      logs: syncedLogs
    })
  } catch (error) {
    console.error('Sync offline logs error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
