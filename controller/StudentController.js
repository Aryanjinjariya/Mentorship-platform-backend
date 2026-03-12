import Student from '../models/Student.js'

// Create a new student
export const createStudent = async (req, res) => {
	try {
		const student = await Student.create({
			name: req.body.name,
			age: req.body.age,
			class: req.body.class,
			address: req.body.address,
			contact: req.body.contact,
			parentId: req.user.id
		})

		res.status(201).json(student)
	} catch (err) {
		res.status(500).json({ message: err.message })
	}
}

// Get all students for logged parent
export const getStudents = async (req, res) => {
	try {
		const students = await Student.find({ parentId: req.user.id })

		res.json(students)
	} catch (err) {
		res.status(500).json({ message: err.message })
	}
}

// Update student
export const updateStudent = async (req, res) => {
	try {
		const student = await Student.findOneAndUpdate(
			{
				_id: req.params.id,
				parentId: req.user.id
			},
			{
				name: req.body.name,
				age: req.body.age,
				class: req.body.class,
				address: req.body.address,
				contact: req.body.contact
			},
			{ new: true }
		)

		if (!student) {
			return res.status(404).json({
				message: 'Student not found or unauthorized'
			})
		}

		res.json(student)
	} catch (err) {
		res.status(500).json({ message: err.message })
	}
}

// Delete student
export const deleteStudent = async (req, res) => {
	try {
		const student = await Student.findOneAndDelete({
			_id: req.params.id,
			parentId: req.user.id
		})

		if (!student) {
			return res.status(404).json({
				message: 'Student not found or unauthorized'
			})
		}

		res.json({
			message: 'Student deleted successfully'
		})
	} catch (err) {
		res.status(500).json({ message: err.message })
	}
}
