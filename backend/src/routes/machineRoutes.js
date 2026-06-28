import express from 'express'
import { getMachines } from '../controllers/machineController.js'
import { authenticate } from '../middleware/auth.js'

const router = express.Router()

router.get('/', authenticate, getMachines)

export default router
