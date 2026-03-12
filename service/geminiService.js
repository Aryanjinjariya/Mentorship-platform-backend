import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

export const summarizeText = async text => {
	const model = genAI.getGenerativeModel({
		model: 'gemini-1.5-flash'
	})

	const prompt = `Summarize this text in a short paragraph:\n${text}`

	const result = await model.generateContent(prompt)

	const response = result.response

	return response.text()
}
