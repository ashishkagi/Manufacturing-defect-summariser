import express from 'express'
import { startSession, endSession, getSessionLogs, getActiveSession } from '../controllers/sessionController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

router.post('/start', authenticate, startSession)
router.post('/:sessionId/end', authenticate, endSession)
router.get('/:sessionId/logs', authenticate, getSessionLogs)
router.get('/active', authenticate, getActiveSession)

export default router
