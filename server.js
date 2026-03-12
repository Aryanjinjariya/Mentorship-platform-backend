import dotenv from 'dotenv'
import express from 'express'
import connectDB from './config/db.js'
import Auth from './routes/Auth.js'
import Booking from './routes/Booking.js'
import Lesson from './routes/Lesson.js'
import Session from './routes/Session.js'
import Student from './routes/Student.js'
import llm from './routes/llm.js'

dotenv.config()

const app = express()

// connect database
connectDB()

// middleware
app.use(express.json())

app.use('/auth', Auth)
app.use('/student', Student)
app.use('/lesson', Lesson)
app.use('/session', Session)
app.use('/booking', Booking)
app.use('/llm', llm)

app.get('/', (req, res) => {
	res.send('API is running...')
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`)
})
