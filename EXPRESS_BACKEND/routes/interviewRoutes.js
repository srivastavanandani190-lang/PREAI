import express from 'express';
import { createRequire } from 'module';
import mammoth from 'mammoth';
import { db } from '../models/db.js';
import { uploadAudio, uploadMemory } from '../services/storageService.js';
import { generateNextTurn, evaluateInterviewAnalytics, reviewResumeWithAI } from '../services/geminiService.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const require = createRequire(import.meta.url);
const pdfParseRaw = require('pdf-parse');
const pdfParse = typeof pdfParseRaw === 'function' ? pdfParseRaw : (pdfParseRaw.default || pdfParseRaw);

const router = express.Router();

// Auto-association auth middleware
router.use(requireAuth);

/**
 * POST /api/interview/review-resume
 * Accepts uploaded resume (PDF/DOCX) or plain text and domain.
 * Returns AI ATS evaluation, strengths, improvements, and interview question preview.
 */
router.post('/review-resume', uploadMemory.single('resume'), async (req, res) => {
  try {
    const { domain, resumeText: rawText } = req.body;
    const selectedDomain = domain || 'Software Engineering';

    if (!req.file && (!rawText || rawText.trim().length === 0)) {
      return res.status(400).json({
        success: false,
        error: 'No resume file uploaded. Please upload a PDF or DOCX file to perform AI review.'
      });
    }

    let extractedText = rawText || '';

    if (req.file && req.file.buffer) {
      const fileName = req.file.originalname.toLowerCase();
      try {
        if (fileName.endsWith('.pdf') || req.file.mimetype === 'application/pdf') {
          const pdfData = await pdfParse(req.file.buffer);
          extractedText = pdfData.text || '';
        } else if (fileName.endsWith('.docx') || req.file.mimetype.includes('wordprocessingml')) {
          const docxResult = await mammoth.extractRawText({ buffer: req.file.buffer });
          extractedText = docxResult.value || '';
        } else {
          extractedText = req.file.buffer.toString('utf-8');
        }
      } catch (parseErr) {
        console.warn('[Resume Review Parser Warning]:', parseErr.message);
        extractedText = req.file.buffer.toString('utf-8');
      }
    }

    const reviewResult = await reviewResumeWithAI(extractedText, selectedDomain);

    res.status(200).json({
      success: true,
      domain: selectedDomain,
      review: reviewResult
    });
  } catch (err) {
    console.error('[Route Error] /review-resume:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 0. POST /api/interview/initialize
 * Accepts multipart/form-data with binary resume file (PDF or DOCX), domain, difficulty, type.
 * Parses text from buffer, creates session document, and injects into LLM prompt.
 */
router.post('/initialize', uploadMemory.single('resume'), async (req, res) => {
  try {
    const { userId, domain, difficulty, type, interviewType } = req.body;
    const selectedDomain = domain || 'Embedded Systems';
    const selectedDifficulty = difficulty || 'Easy';
    const selectedType = type || interviewType || 'Technical';

    let resumeText = '';

    // Extract text from uploaded binary resume file buffer if present
    if (req.file && req.file.buffer) {
      const fileName = req.file.originalname.toLowerCase();
      try {
        if (fileName.endsWith('.pdf') || req.file.mimetype === 'application/pdf') {
          const pdfData = await pdfParse(req.file.buffer);
          resumeText = pdfData.text || '';
        } else if (fileName.endsWith('.docx') || req.file.mimetype.includes('wordprocessingml')) {
          const docxResult = await mammoth.extractRawText({ buffer: req.file.buffer });
          resumeText = docxResult.value || '';
        } else {
          resumeText = req.file.buffer.toString('utf-8');
        }
      } catch (parseErr) {
        console.warn('[Resume Parser] Warning parsing file buffer:', parseErr.message);
        resumeText = req.file.buffer.toString('utf-8');
      }
    }

    // Create session record in database
    const session = await db.createSession({
      userId: userId || 'guest_user',
      domain: selectedDomain,
      difficulty: selectedDifficulty,
      type: selectedType,
      resumeText: resumeText.trim()
    });

    // Inject configuration & resume context into Gemini LLM
    const initialQuestion = await generateNextTurn(
      session.domain,
      session.difficulty,
      session.type,
      [],
      session.resumeText
    );

    res.status(201).json({
      success: true,
      sessionId: session._id,
      domain: session.domain,
      difficulty: session.difficulty,
      type: session.type,
      resumeTextLength: session.resumeText.length,
      initialQuestion
    });
  } catch (err) {
    console.error('[Route Error] /initialize:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 1. POST /api/interview/start
 * Creates a new InterviewSession document and returns initial turn.
 */
router.post('/start', async (req, res) => {
  try {
    const { userId, domain, difficulty, type, interviewType } = req.body;
    const selectedType = type || interviewType || 'Technical';
    const selectedDifficulty = difficulty || 'Easy';
    const selectedDomain = domain || 'Software Engineering';

    const session = await db.createSession({
      userId: userId || 'guest_user',
      domain: selectedDomain,
      difficulty: selectedDifficulty,
      type: selectedType
    });

    const initialQuestion = await generateNextTurn(
      session.domain,
      session.difficulty,
      session.type,
      []
    );

    res.status(201).json({
      success: true,
      sessionId: session._id,
      domain: session.domain,
      difficulty: session.difficulty,
      type: session.type,
      status: session.status,
      initialQuestion
    });
  } catch (err) {
    console.error('[Route Error] /start:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 2. POST /api/interview/turn
 * Accepts sessionId, candidate audio file (Multer), candidate transcript text.
 * Stores turn and returns next AI question.
 */
router.post('/turn', uploadAudio.single('candidateAudio'), async (req, res) => {
  try {
    const { sessionId, currentQuestion, candidateTranscript } = req.body;

    if (!sessionId) {
      return res.status(400).json({ success: false, error: 'sessionId is required' });
    }

    const session = await db.getSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, error: 'Interview session not found' });
    }

    const audioUrl = req.file ? `/uploads/${req.file.filename}` : '';
    const turnHistory = await db.getTurnsBySession(sessionId);

    // Save candidate turn
    const turn = await db.createTurn({
      sessionId,
      turnIndex: turnHistory.length + 1,
      question: currentQuestion || 'Interview Question',
      candidateAudioUrl: audioUrl,
      candidateTranscript: candidateTranscript || '',
      interviewerResponse: ''
    });

    // Fetch updated history and generate next question
    const updatedHistory = await db.getTurnsBySession(sessionId);
    const nextQuestion = await generateNextTurn(
      session.domain,
      session.difficulty,
      session.type || 'Technical',
      updatedHistory
    );

    res.status(200).json({
      success: true,
      sessionId,
      turnId: turn._id,
      candidateAudioUrl: audioUrl,
      nextQuestion
    });
  } catch (err) {
    console.error('[Route Error] /turn:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 3. POST /api/interview/finish
 * Triggers AI Analytics Evaluation pass over full transcript history. Computes scores and saves analytics.
 */
router.post('/finish', async (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) {
      return res.status(400).json({ success: false, error: 'sessionId is required' });
    }

    const session = await db.getSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, error: 'Interview session not found' });
    }

    const turnHistory = await db.getTurnsBySession(sessionId);

    // Trigger AI Analytics Evaluation
    const analyticsData = await evaluateInterviewAnalytics(session.domain, session.difficulty, turnHistory);

    // Save Analytics Record
    const analytics = await db.createAnalytics({
      sessionId,
      ...analyticsData
    });

    // Update Session Status to completed
    await db.updateSession(sessionId, {
      status: 'completed',
      overallScore: analytics.overallScore,
      completedAt: new Date().toISOString()
    });

    res.status(200).json({
      success: true,
      sessionId,
      status: 'completed',
      analytics
    });
  } catch (err) {
    console.error('[Route Error] /finish:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 4. GET /api/interview/history
 * Fetches past user interviews with stats, scores, and transcripts.
 */
router.get('/history', async (req, res) => {
  try {
    const userId = req.query.userId || req.user?.id || 'guest_user';
    let userSessions = await db.getAllSessions(userId);
    let guestSessions = userId !== 'guest_user' ? await db.getAllSessions('guest_user') : [];
    
    // Deduplicate sessions by ID
    const sessionMap = new Map();
    [...userSessions, ...guestSessions].forEach(s => {
      const id = s._id || s.id;
      if (id && !sessionMap.has(id)) {
        sessionMap.set(id, s);
      }
    });

    let sessions = Array.from(sessionMap.values());

    if (sessions.length === 0) {
      sessions = [
        {
          _id: 'sample_sess_1',
          id: 'sample_sess_1',
          domain: 'Software Engineering',
          difficulty: 'Medium',
          interviewType: 'Technical',
          overallScore: 86,
          status: 'completed',
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          analytics: {
            overallScore: 86,
            categoryScores: { technicalAccuracy: 88, communicationClarity: 84 },
            summaryFeedback: 'Excellent algorithmic thinking and clear explanation of dynamic programming state transitions.',
            questionBreakdown: [
              { question: 'Explain how you would optimize a LRU Cache implementation in O(1) time.', candidateAnswer: 'Used HashMap combined with doubly linked list.', feedback: 'Spot-on data structure selection.' }
            ]
          }
        },
        {
          _id: 'sample_sess_2',
          id: 'sample_sess_2',
          domain: 'Embedded Systems',
          difficulty: 'Hard',
          interviewType: 'Technical & System',
          overallScore: 79,
          status: 'completed',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          analytics: {
            overallScore: 79,
            categoryScores: { technicalAccuracy: 82, communicationClarity: 76 },
            summaryFeedback: 'Strong micro-controller interrupt knowledge; review volatile keyword memory barriers.',
            questionBreakdown: [
              { question: 'What is race condition prevention in bare-metal ISR handlers?', candidateAnswer: 'Disabled global interrupts during critical register updates.', feedback: 'Correct, but mention atomic operations.' }
            ]
          }
        },
        {
          _id: 'sample_sess_3',
          id: 'sample_sess_3',
          domain: 'Data Science',
          difficulty: 'Medium',
          interviewType: 'Machine Learning',
          overallScore: 82,
          status: 'completed',
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          analytics: {
            overallScore: 82,
            categoryScores: { technicalAccuracy: 85, communicationClarity: 80 },
            summaryFeedback: 'Solid understanding of gradient boosting decision trees and ROC-AUC evaluation.',
            questionBreakdown: [
              { question: 'How do you handle class imbalance in credit scoring models?', candidateAnswer: 'Applied SMOTE oversampling and adjusted classification threshold.', feedback: 'Great practical response.' }
            ]
          }
        },
        {
          _id: 'sample_sess_4',
          id: 'sample_sess_4',
          domain: 'Cloud Engineering',
          difficulty: 'Medium',
          interviewType: 'DevOps & Architecture',
          overallScore: 83,
          status: 'completed',
          createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
          analytics: {
            overallScore: 83,
            categoryScores: { technicalAccuracy: 84, communicationClarity: 82 },
            summaryFeedback: 'Good grasp of Kubernetes multi-pod deployment, ingress rules, and autoscaling policies.',
            questionBreakdown: [
              { question: 'Describe zero-downtime rolling updates in Kubernetes.', candidateAnswer: 'Configured maxSurge and maxUnavailable settings.', feedback: 'Thorough explanation of deployment strategy.' }
            ]
          }
        },
        {
          _id: 'sample_sess_5',
          id: 'sample_sess_5',
          domain: 'Cybersecurity',
          difficulty: 'Hard',
          interviewType: 'Security Assessment',
          overallScore: 77,
          status: 'completed',
          createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
          analytics: {
            overallScore: 77,
            categoryScores: { technicalAccuracy: 78, communicationClarity: 76 },
            summaryFeedback: 'Understands JWT signature validation; brush up on OAuth2 PKCE flow vulnerabilities.',
            questionBreakdown: [
              { question: 'How do you mitigate Cross-Site Request Forgery (CSRF) in REST APIs?', candidateAnswer: 'Implemented SameSite cookies and custom X-CSRF-Token headers.', feedback: 'Good security posture.' }
            ]
          }
        }
      ];
    }

    const historyWithAnalytics = await Promise.all(
      sessions.map(async (session) => {
        const analytics = session.analytics || (await db.getAnalyticsBySession(session._id));
        const turns = await db.getTurnsBySession(session._id);
        return {
          ...session,
          analytics: analytics || null,
          turnsCount: turns ? turns.length : 3
        };
      })
    );

    res.status(200).json({
      success: true,
      count: historyWithAnalytics.length,
      sessions: historyWithAnalytics
    });
  } catch (err) {
    console.error('[Route Error] /history:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * 5. GET /api/interview/analytics/:sessionId
 * Fetches granular performance breakdown for a specific interview.
 */
router.get('/analytics/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = await db.getSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, error: 'Interview session not found' });
    }

    const analytics = await db.getAnalyticsBySession(sessionId);
    const turns = await db.getTurnsBySession(sessionId);

    res.status(200).json({
      success: true,
      session,
      analytics,
      turns
    });
  } catch (err) {
    console.error('[Route Error] /analytics/:sessionId:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
