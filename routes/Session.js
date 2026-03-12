import express from 'express'
import { createSession, getSession } from '../controller/SessionController.js'
import { auth } from '../middleware/auth.js'
import { authorize } from '../middleware/role.js'

const router = express.Router()
router.post('/', auth, authorize('mentor'), createSession)
router.get('/', auth, authorize('mentor'), getSession)

export default router
