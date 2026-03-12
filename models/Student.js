import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema(
	{
		name: String,
		class: String,
		contact: Number,
		address: String,

		age: Number,

		parentId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: 'User'
		}
	},
	{ timestamps: true }
)

export default mongoose.model('Student', studentSchema)
