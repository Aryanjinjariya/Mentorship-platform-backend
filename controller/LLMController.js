import { summarizeText } from '../service/geminiService.js'

export const summarize = async (req, res) => {
	try {
		const { text } = req.body

		if (!text) {
			return res.status(400).json({
				message: 'Text is required'
			})
		}

		const summary = await summarizeText(text)

		res.json({
			summary
		})
	} catch (error) {
		res.status(500).json({
			message: error.message
		})
	}
}
