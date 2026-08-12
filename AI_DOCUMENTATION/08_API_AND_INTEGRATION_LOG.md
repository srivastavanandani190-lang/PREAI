# 08 — API & AI Integration Log

## 📌 Overview

This document specifies the integration architecture between the **PrepAI Node.js Backend**, the **Google Gemini AI SDK**, and the **React Frontend Client**.

---

## 🤖 Google Gemini AI Service Architecture

The backend AI logic resides in `EXPRESS_BACKEND/services/geminiService.js`, which interfaces with the `@google/generative-ai` SDK using `process.env.GEMINI_API_KEY`.

### 1. Model Configuration
- **Primary Model**: `gemini-2.5-flash` / `gemini-1.5-flash`
- **Fallback**: Pre-configured 25-Question Domain Bank Matrix covering domains including Software Engineering, Embedded Systems, Data Science, DevOps, Frontend Engineering, Backend Engineering, Cybersecurity, and Product Management.

### 2. Core AI Service Functions

#### A. `generateNextInterviewQuestion(domain, difficulty, type, history, resumeText)`
- Construct system prompt instructing Gemini to act as a senior engineering interviewer.
- Contextualizes questions based on difficulty level and candidate resume text.
- Enforces concise single-question output formatted as clean JSON.

#### B. `evaluateInterviewSession(session, turns)`
- Evaluates the candidate's entire multi-turn interview transcript.
- Instructs Gemini to generate a structured evaluation JSON payload containing:
  - `overallScore`: Integer (0-100)
  - `categoryScores`: `{ technicalAccuracy, communicationClarity, problemSolving }`
  - `keyStrengths`: Array of strings
  - `areasToImprove`: Array of strings
  - `speechAnalytics`: `{ fillerWordUsage, pacing }`
  - `questionBreakdown`: Detailed array of `{ question, candidateAnswer, score, idealAnswerSummary }`
  - `summaryFeedback`: Overall paragraph summary

#### C. `generateAssistantChatResponse(message, history)`
- Powers the interactive AI career copilot modal (`AIChatbotModal.jsx`).
- Provides career advice, code explanations, and resume feedback.

---

## 🔌 API Integration Pipeline

```
                               ┌──────────────────────────────────┐
                               │     React Client (api.js)        │
                               └────────────────┬─────────────────┘
                                                │
                                                │ HTTP POST /api/interview/turn (FormData)
                                                ▼
                               ┌──────────────────────────────────┐
                               │  Express Route (interviewRoutes) │
                               └────────────────┬─────────────────┘
                                                │
                                                │ Call geminiService.generateNextInterviewQuestion()
                                                ▼
                               ┌──────────────────────────────────┐
                               │    Google Gemini API Gateway     │
                               └────────────────┬─────────────────┘
                                                │
                                                │ Return JSON Response
                                                ▼
                               ┌──────────────────────────────────┐
                               │   Database Persistence Layer     │
                               │    (Session / Turn Updated)      │
                               └──────────────────────────────────┘
```

---

## 🛡️ Error Handling & Fallback Strategy

1. **Missing API Key**: If `GEMINI_API_KEY` is undefined or invalid, `geminiService.js` logs a warning and dynamically picks a question from `DOMAIN_QUESTION_BANKS`.
2. **Quota / Rate Limits**: API exceptions (e.g., HTTP 429 Rate Exceeded) trigger exponential backoff retry algorithms or fall back to pre-indexed question banks to ensure zero user interruption during mock interviews.
3. **JSON Parse Resilience**: If Gemini returns markdown-formatted code blocks (e.g. ````json ... ````), regex match patterns extract the inner JSON substring before calling `JSON.parse()`.
