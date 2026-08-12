import express from 'express';
import { askGeminiAssistant } from '../services/geminiService.js';

const router = express.Router();

/**
 * POST /api/chat/assistant
 * Gemini-Powered AI Chatbot Endpoint
 */
router.post('/assistant', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Message string is required.'
      });
    }

    const reply = await askGeminiAssistant(message, history || []);
    return res.status(200).json({
      success: true,
      reply
    });
  } catch (err) {
    console.error('[Chat Router] Error in AI Assistant chat:', err.message);
    res.status(500).json({
      success: false,
      error: 'Failed to process AI assistant response.'
    });
  }
});

export default router;
