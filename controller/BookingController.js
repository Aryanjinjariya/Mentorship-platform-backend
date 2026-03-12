import Booking from '../models/Booking.js'
import Session from '../models/Session.js'

// Parent books session
export const bookSession = async (req, res) => {
	try {
		const session = await Session.findById(req.body.sessionId)

		if (!session) {
			return res.status(404).json({ message: 'Session not found' })
		}

		const booking = await Booking.create({
			sessionId: req.body.sessionId,
			studentId: req.body.studentId,
			parentId: req.user.id
		})

		res.status(201).json(booking)
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}
