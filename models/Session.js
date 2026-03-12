import mongoose from 'mongoose'

const sessionSchema = new mongoose.Schema(
	{
		lessonId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'Lesson',
			required: true
		},

		mentorId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'User',
			required: true
		},

		date: {
			type: Date,
			required: true
		},

		maxStudents: {
			type: Number,
			default: 5
		},
		sumarry: String
	},
	{ timestamps: true }
)

export default mongoose.model('Session', sessionSchema)
