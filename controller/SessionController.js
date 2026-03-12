import Session from '../models/Session.js'

// Create Session
export const createSession = async (req, res) => {
	try {
		const session = await Session.create({
			lessonId: req.body.lessonId,
			date: req.body.date,
			maxStudents: req.body.maxStudents,
			sumarry: req.body.sumarry,
			mentorId: req.user.id
		})
		res.status(201).json(session)
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}

// Get All Session

export const getSession = async (req, res) => {
	try {
		const session = await Session.find({
			lessonId: req.params.lessonId
		})
		res.json(session)
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}
