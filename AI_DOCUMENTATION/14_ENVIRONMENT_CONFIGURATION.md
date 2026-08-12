# 14 — Environment Configuration

## 📌 Configuration Schema & Secrets Management

This document defines all environment variables, API keys, and configuration schemas required to run **PrepAI** locally and in production.

---

## 🔒 Security Best Practices

> [!CAUTION]
> **NEVER commit real API keys, credentials, or `.env` files to Git repositories.** Real API keys committed to public GitHub repositories will be compromised by automated bots within minutes.

- Real environment variables reside in `.env` (ignored by `.gitignore`).
- A safe template file is maintained at `EXPRESS_BACKEND/.env.example`.

---

## 📝 Environment Variables Reference

### Backend Configuration (`EXPRESS_BACKEND/.env`)

```env
# HTTP Port for Express Server
PORT=5000

# Environment Mode (development | production)
ENV=development

# Google Gemini API Key (Required for AI Interviewer & Chat Copilot)
# Obtain from: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

# MongoDB Connection String (Optional: falls back to persistent NeDB files if unreachable)
MONGODB_URI=mongodb://localhost:27017/prepai_interview
```

### Frontend Configuration (`FRONTEND/.env` / Vercel Environment Variables)

```env
# Base URL for Express Backend API (Optional in local dev, Defaults to http://localhost:5000)
# Set in Vercel settings to point to your deployed backend (e.g. https://prepai-backend.onrender.com)
VITE_API_URL=https://your-backend.onrender.com
```

---

## 🛡️ Git Secrets Prevention Rules (`.gitignore`)

The repository root `.gitignore` enforces strict exclusions:

```gitignore
# Environment secrets
.env
.env.local
.env.*.local

# Dependencies
node_modules/

# Build artifacts
FRONTEND/dist/

# Local databases containing candidate data
EXPRESS_BACKEND/data/*.db
```
