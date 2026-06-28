import express from 'express'
import { logDefect, getRecentLogs, syncOfflineLogs } from '../controllers/defectLogController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

router.post('/log', authenticate, logDefect)
router.get('/recent', authenticate, getRecentLogs)
router.post('/sync', authenticate, syncOfflineLogs)

export default router
