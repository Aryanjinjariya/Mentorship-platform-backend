import express from 'express'
import { bookSession } from '../controller/BookingController.js'
import { auth } from '../middleware/auth.js'
import { authorize } from '../middleware/role.js'

const router = express.Router()

// parent books session
router.post('/', auth, authorize('parent'), bookSession)

export default router
