import Lesson from '../models/Lesson.js'

// Create Lesson
export const createLesson = async (req, res) => {
	try {
		const lesson = await Lesson.create({
			title: req.body.title,
			description: req.body.description,
			difficulty: req.body.difficulty,
			mentorId: req.user.id
		})

		res.status(201).json(lesson)
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}

// Update lesson
export const updateLesson = async (req, res) => {
	try {
		const lesson = await Lesson.findOneAndUpdate(
			{
				_id: req.params.id,
				mentorId: req.user.id
			},
			{
				title: req.body.title,
				description: req.body.description,
				difficulty: req.body.difficulty
			},
			{
				new: true
			}
		)
		if (!lesson) {
			return res.status(404).json({ message: 'Lesson not found' })
		}
		res.json(lesson)
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}

//Delete Lesson
export const deleteLesson = async (req, res) => {
	try {
		const lesson = await Lesson.findOneAndDelete({
			_id: req.params.id,
			mentorId: req.user.id
		})
		if (!lesson) {
			return res.status(404).json({ message: 'Lesson not found' })
		}
		res.json({
			message: 'Lesson deleted Successfully'
		})
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}

// Get All Lesson
export const getLesson = async (req, res) => {
	try {
		const lesson = await Lesson.find({
			lessonId: req.params.lessonId
		})
		res.json(lesson)
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}
