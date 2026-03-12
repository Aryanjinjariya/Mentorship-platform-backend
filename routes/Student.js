import express from 'express'
import {
	createStudent,
	deleteStudent,
	getStudents,
	updateStudent
} from '../controller/StudentController.js'

import { auth } from '../middleware/auth.js'
import { authorize } from '../middleware/role.js'

const router = express.Router()

// Parent only
router.post('/', auth, authorize('parent'), createStudent)

router.get('/', auth, authorize('parent'), getStudents)

router.put('/:id', auth, authorize('parent'), updateStudent)

router.delete('/:id', auth, authorize('parent'), deleteStudent)

export default router
