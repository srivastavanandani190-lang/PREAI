# 09 — Database Log

## 📌 Database Architecture Overview

**PrepAI** features a dual-tier data layer designed in `EXPRESS_BACKEND/models/db.js`. It provides production-grade MongoDB schema mapping alongside a zero-dependency persistent NeDB datastore fallback.

---

## 🗄️ Database Schemas & Data Models

### 1. `User` Model
- **Purpose**: Stores candidate user registration credentials.
- **Fields**:
  - `email`: String (Required, Unique, Lowercase, Indexed)
  - `passwordHash`: String (Required, bcrypt hashed)
  - `createdAt`: ISO Date String / Date
  - `lastLoginAt`: ISO Date String / Date
  - `lastPasswordChangeAt`: ISO Date String / Date

### 2. `InterviewSession` Model
- **Purpose**: Records individual mock interview sessions.
- **Fields**:
  - `_id`: Auto-generated unique identifier
  - `userId`: String (Default: `'guest_user'`)
  - `domain`: String (e.g. `'Software Engineering'`, `'Embedded Systems'`)
  - `difficulty`: String (`'Easy'`, `'Medium'`, `'Hard'`)
  - `type`: String (`'Technical'`, `'Behavioral'`, `'System Design'`)
  - `resumeText`: String (Parsed text from uploaded resume)
  - `status`: String Enum (`'in_progress'`, `'completed'`)
  - `totalDuration`: Number (in seconds)
  - `overallScore`: Number (0-100)
  - `createdAt`: Date / ISO String
  - `completedAt`: Date / ISO String

### 3. `InterviewTurn` Model
- **Purpose**: Tracks turn-by-turn question and answer dialogue during an interview.
- **Fields**:
  - `sessionId`: String (Foreign key to `InterviewSession`)
  - `turnIndex`: Number (1-indexed turn sequence)
  - `question`: String (Interviewer AI question)
  - `candidateAudioUrl`: String (Relative filepath to uploaded WebM/Ogg audio)
  - `candidateTranscript`: String (Candidate spoken/typed response)
  - `interviewerResponse`: String (AI evaluation and follow-up prompt)
  - `timestamp`: Date / ISO String

### 4. `InterviewAnalytics` Model
- **Purpose**: Stores comprehensive AI evaluation reports generated upon interview completion.
- **Fields**:
  - `sessionId`: String (Foreign key to `InterviewSession`)
  - `overallScore`: Number
  - `categoryScores`: Object `{ technicalAccuracy, communicationClarity, problemSolving }`
  - `keyStrengths`: Array of Strings
  - `areasToImprove`: Array of Strings
  - `speechAnalytics`: Object `{ fillerWordUsage, pacing }`
  - `questionBreakdown`: Array of Objects `{ question, candidateAnswer, score, idealAnswerSummary }`
  - `summaryFeedback`: Text summary
  - `createdAt`: Date / ISO String

---

## 💾 Local Datastore Directory (`EXPRESS_BACKEND/data/`)

When running under NeDB fallback mode, data is persisted locally in JSON lines datastores:
- `users.db`: Account database
- `sessions.db`: Session records
- `turns.db`: Turn dialogue history
- `analytics.db`: Complete evaluation reports

These `.db` files are ignored in `.gitignore` to keep personal candidate data private.
