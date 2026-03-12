import express from 'express'
import { summarize } from '../controller/LLMController.js'
import { auth } from '../middleware/auth.js'
import { llmLimiter } from '../middleware/ratelimit.js'

const router = express.Router()

router.post('/summarize', auth, llmLimiter, summarize)

export default router
