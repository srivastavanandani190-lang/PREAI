import express from 'express';
import multer from 'multer';
import { PDFParse } from 'pdf-parse';
import { requireAuth } from '../middleware/authMiddleware.js';
import { analyzeResumeATS } from '../services/geminiService.js';

const router = express.Router();

// Setup multer for in-memory file uploads (max 5MB)
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    // Only accept PDFs for now
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are currently supported for ATS parsing.'));
    }
  }
});

/**
 * POST /api/resume/analyze-ats
 * Uploads a resume and analyzes it against a target role using Gemini
 */
router.post('/analyze-ats', requireAuth, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No resume file uploaded.' });
    }

    const targetRole = req.body.targetRole || 'Software Engineering';

    const parser = new PDFParse(new Uint8Array(req.file.buffer));
    await parser.load();
    const textObj = await parser.getText();
    const resumeText = textObj.text;

    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Could not extract text from the PDF. It may be an image-based PDF.' });
    }

    // Analyze using Gemini
    const atsResult = await analyzeResumeATS(resumeText, targetRole);

    return res.status(200).json({
      success: true,
      score: atsResult.score,
      feedback: atsResult.feedback,
      metrics: atsResult.metrics
    });
  } catch (err) {
    console.error('[Resume Routes] ATS Analysis Error:', err.message);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to process resume for ATS scoring.'
    });
  }
});

export default router;
