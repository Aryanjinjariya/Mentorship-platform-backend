import express from 'express'
import {
	createLesson,
	deleteLesson,
	getLesson,
	updateLesson
} from '../controller/LessonController.js'
import { auth } from '../middleware/auth.js'
import { authorize } from '../middleware/role.js'

const router = express.Router()
router.post('/', auth, authorize('mentor'), createLesson)
router.put('/update/:id', auth, authorize('mentor'), updateLesson)
router.delete('/delete/:id', auth, authorize('mentor'), deleteLesson)
router.get('/all', auth, authorize('mentor'), getLesson)

export default router
