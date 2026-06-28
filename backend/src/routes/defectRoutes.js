import express from 'express'
import { getDefects } from '../controllers/defectController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

router.get('/', authenticate, getDefects)

export default router
