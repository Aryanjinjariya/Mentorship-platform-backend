import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
	{
		sessionId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Session',
			required: true
		},

		parentId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'User',
			required: true
		},

		studentId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Student',
			required: true
		}
	},
	{ timestamps: true }
)

export default mongoose.model('Booking', bookingSchema)
