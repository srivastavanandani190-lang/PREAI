# 01 — Project Overview

## 📌 Project Summary

**PrepAI** is an intelligent, voice- and text-enabled AI mock interview platform designed to accelerate candidate preparation for technical, behavioral, and domain-specific engineering interviews. Built specifically for the **ABTalks Hackathon**, PrepAI provides real-time AI-generated interview questions, interactive speech and transcript submission, detailed performance analytics, preparation streak tracking, and customizable professional profiles.

---

## 🎯 Key Objectives

1. **Realistic Interview Simulation**: Simulate real-world engineering interviews across multiple domains (Software Engineering, Embedded Systems, Data Science, Product Management, etc.) with configurable difficulty levels (Easy, Medium, Hard).
2. **AI-Driven Personalization**: Parse candidate resumes (PDF/DOCX) and context (LinkedIn, GitHub, LeetCode, GeeksforGeeks) to dynamically tailor interview questions using Google Gemini AI.
3. **Actionable Feedback & Scoring**: Evaluate candidate responses across technical accuracy, communication clarity, and problem-solving metrics, generating granular question-by-question feedback.
4. **Frictionless Candidate Experience**: Provide a modern, responsive UI with dark/light mode switching, instant toast notifications, persistent local storage synchronization, and simple authentication.

---

## 🏛️ High-Level System Architecture

```
                               ┌──────────────────────────────────────────┐
                               │             React 18 Frontend            │
                               │        (Vite + Tailwind + Router)        │
                               └────────────────────┬─────────────────────┘
                                                    │
                                                    │ HTTP / REST API (Axios / Fetch)
                                                    ▼
                               ┌──────────────────────────────────────────┐
                               │           Node.js Express Backend        │
                               │   (Auth, Chat, Dashboard, Interview)    │
                               └──────────┬────────────────────┬──────────┘
                                          │                    │
                ┌─────────────────────────┴─┐                ┌─┴────────────────────────┐
                │ Google Gemini AI Service  │                │    Data Storage Layer    │
                │ (@google/generative-ai)   │                │ Mongoose (MongoDB) + NeDB │
                └───────────────────────────┘                └──────────────────────────┘
```

---

## 💻 Core Component Breakdown

### 1. Frontend (`FRONTEND/`)
- **Vite + React 18**: Ultra-fast build tool and reactive UI layer.
- **Tailwind CSS & Custom Tokens**: Responsive design system supporting dark `#090417` and light `#f8fafc` themes.
- **Key Modules**:
  - `Home.jsx`: Public landing page with features showcase.
  - `Login.jsx`: Direct email/password authentication form.
  - `Dashboard.jsx`: Performance score trend, streak calculator, analytics overview.
  - `Mockinterview.jsx`: Interview category selection and session setup.
  - `Liveinterview.jsx`: Real-time AI interviewer interface with voice & text input.
  - `History.jsx`: Interactive past interview transcript viewer & scores breakdown.
  - `Profile.jsx`: Candidate profile, location autocomplete, platform links (LinkedIn, GitHub, LeetCode, GFG), resume upload/download.
  - `Setting.jsx`: Account settings, password change, app preferences.
  - `NotificationCenter.jsx`: Global event-driven toast notification system.
  - `AIChatbotModal.jsx`: Embedded AI career copilot drawer.

### 2. Express Backend (`EXPRESS_BACKEND/`)
- **Server (`server.js`)**: Express application listening on PORT 5000 (configurable via `PORT` env).
- **Controllers & Routes**:
  - `authRoutes.js`: Login, register, password update.
  - `interviewRoutes.js`: Session initialization, resume processing, turn handling, analytics finalization.
  - `dashboardRoutes.js`: Aggregated user metrics, streak calculations, performance breakdowns.
  - `chatRoutes.js`: Gemini AI assistant conversational endpoint.
- **AI Engine (`services/geminiService.js`)**: Interfaces with `@google/generative-ai` SDK with fallback domain question banks.
- **Dual Storage (`models/db.js`)**: Tries MongoDB via Mongoose first; seamlessly falls back to persistent NeDB disk datastores (`users.db`, `sessions.db`, `turns.db`, `analytics.db`).

---

## 🔒 Security & Environment Architecture

- Secrets (`GEMINI_API_KEY`, `MONGODB_URI`, `JWT_SECRET`) are stored strictly in server-side `.env` configuration.
- Client-side API URLs dynamically resolve via `import.meta.env.VITE_API_URL`, defaulting to `http://localhost:5000`.
- The repository root features a strict `.gitignore` preventing commit of `.env`, `node_modules/`, `dist/`, or SQLite database files.
