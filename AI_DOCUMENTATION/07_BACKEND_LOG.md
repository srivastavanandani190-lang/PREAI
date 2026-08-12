# 07 — Backend Engineering Log

## 📌 Overview

The backend of **PrepAI** is a modular **Node.js** and **Express.js** application located in `EXPRESS_BACKEND/`, providing RESTful API services for authentication, AI interview simulation, candidate transcript processing, analytics calculation, and assistant chat.

---

## 🏗️ Server Architecture & Middleware Stack

```
                                  ┌───────────────────────────┐
                                  │   Incoming HTTP Request   │
                                  └─────────────┬─────────────┘
                                                │
                                                ▼
                                  ┌───────────────────────────┐
                                  │   cors() & express.json() │
                                  └─────────────┬─────────────┘
                                                │
                                                ▼
                                  ┌───────────────────────────┐
                                  │ Express Static (/uploads) │
                                  └─────────────┬─────────────┘
                                                │
                                                ▼
                                  ┌───────────────────────────┐
                                  │  Authentication Middleware│
                                  │   (authMiddleware.js)     │
                                  └─────────────┬─────────────┘
                                                │
                                                ▼
                                  ┌───────────────────────────┐
                                  │     API Route Handlers    │
                                  └─────────────┬─────────────┘
                                                │
                          ┌─────────────────────┼─────────────────────┐
                          ▼                     ▼                     ▼
                   /api/interview         /api/auth             /api/dashboard
```

---

## 📡 API Endpoint Mapping

### 1. Health Endpoint
- `GET /api/health` — Returns server health status and port configuration.

### 2. Authentication Routes (`/api/auth`)
- `POST /api/auth/register` — Registers a new user account with hashed password (`bcryptjs`).
- `POST /api/auth/login` — Verifies user credentials and returns JWT token (`jsonwebtoken`).
- `POST /api/auth/change-password` — Validates current password and updates password hash.
- `POST /api/auth/logout` — Server-side logout acknowledgement.

### 3. Interview Routes (`/api/interview`)
- `POST /api/interview/initialize` — Accepts `FormData` with optional resume file upload, parses candidate background, creates session in DB.
- `POST /api/interview/start` — Initializes a new session with domain, difficulty, type parameters.
- `POST /api/interview/turn` — Accepts candidate audio file (`Multer`) and transcript, queries Gemini AI service for feedback and next question.
- `POST /api/interview/finish` — Finalizes session, evaluates full interview transcript via Gemini AI, saves structured analytics report.
- `GET /api/interview/history` — Returns candidate interview session history list.
- `GET /api/interview/analytics/:sessionId` — Returns detailed analytics evaluation for a specific interview session.

### 4. Dashboard & Analytics Routes (`/api/dashboard` & `/api/analytics`)
- `GET /api/dashboard/overview` — Aggregates user metrics, average score, preparation streak count, and recommended focus areas.
- `GET /api/analytics/progress-breakdown` — Returns domain-specific progress percentages and category breakdown.

### 5. Chat Assistant Routes (`/api/chat`)
- `POST /api/chat/assistant` — Receives message and chat history, queries Gemini AI service, returns assistant advice.

---

## 📦 Key Dependencies
- `express`: Core Web framework.
- `@google/generative-ai`: Official Google Gemini API client SDK.
- `mongoose`: MongoDB Object Data Modeling (ODM) library.
- `nedb-promises`: File-based JSON database engine used for local fallback storage.
- `multer`: Middleware for handling `multipart/form-data` audio file uploads.
- `jsonwebtoken`: Standard JWT token signing and verification.
- `bcryptjs`: Password hashing algorithm.
- `cors`: Cross-Origin Resource Sharing middleware.
- `dotenv`: Environment variables loader.
