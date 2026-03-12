import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

// Register user
export const signup = async (req, res) => {
	try {
		const { name, email, password, role } = req.body

		if (!name || !email || !password || !role) {
			return res.status(400).json({
				message: 'Name, email, password and role are required'
			})
		}

		let user = await User.findOne({ email })

		if (user) {
			return res.status(400).json({ message: 'User already exists' })
		}

		const salt = await bcrypt.genSalt(10)
		const hashedPassword = await bcrypt.hash(password, salt)

		user = new User({
			name,
			email,
			password: hashedPassword,
			role
		})

		await user.save()

		res.status(201).json({
			message: 'User registered successfully',
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role
			}
		})
	} catch (err) {
		res.status(500).json({ error: err.message })
	}
}

// Login user
export const login = async (req, res) => {
	try {
		const { email, password } = req.body

		if (!email || !password) {
			return res.status(400).json({
				message: 'Email and password are required'
			})
		}

		const user = await User.findOne({ email })

		if (!user) {
			return res.status(400).json({ message: 'Invalid credentials' })
		}

		const isMatch = await bcrypt.compare(password, user.password)

		if (!isMatch) {
			return res.status(400).json({ message: 'Invalid credentials' })
		}

		const payload = {
			id: user._id,
			role: user.role
		}

		const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' })

		res.json({
			message: 'Login successful',
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role
			}
		})
	} catch (err) {
		res.status(500).json({ error: err.message })
	}
}
