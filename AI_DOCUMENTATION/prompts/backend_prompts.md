# Backend Reusable Prompts

## 1. Hybrid MongoDB / NeDB Datastore Wrapper Prompt

### Purpose
Builds a zero-config dual database wrapper that tries MongoDB via Mongoose and falls back to persistent local NeDB files.

### Prompt
```text
Implement a dual database wrapper in EXPRESS_BACKEND/models/db.js:
1. Attempt connection to process.env.MONGODB_URI using Mongoose with a 2000ms timeout.
2. If MongoDB is unavailable, set isMongoConnected = false and fall back to disk-backed NeDB datastores (users.db, sessions.db, turns.db, analytics.db).
3. Expose unified helper methods (createSession, getSession, updateSession, createTurn, createAnalytics, findUserByEmail, createUser) that operate seamlessly regardless of database engine.
```

---

## 2. Gemini Interview Question & Evaluation Service Prompt

### Purpose
Connects Express backend to Google Gemini AI SDK for interview question generation and transcript evaluation.

### Prompt
```text
Create an AI service module in EXPRESS_BACKEND/services/geminiService.js using @google/generative-ai:
1. Initialize GoogleGenerativeAI client using process.env.GEMINI_API_KEY.
2. Write generateNextInterviewQuestion() to generate domain-specific, resume-aware interview questions.
3. Write evaluateInterviewSession() to parse complete interview transcripts and return overall score (0-100), category scores, key strengths, areas to improve, and question breakdowns as structured JSON.
4. Include a 25-question domain bank matrix fallback per domain in case of API rate limits.
```

---

## 3. JWT & Bcrypt Authentication Routes Prompt

### Purpose
Implements secure password hashing, JWT token signing, and auth middleware guards in Express.

### Prompt
```text
Build authentication endpoints in EXPRESS_BACKEND/routes/authRoutes.js:
1. POST /api/auth/register: Hash user passwords with bcryptjs (salt 10) and save to database.
2. POST /api/auth/login: Verify password hash and return signed JWT token (expires in 7 days).
3. POST /api/auth/change-password: Guard with authMiddleware.js, verify current password, and update password hash.
```
