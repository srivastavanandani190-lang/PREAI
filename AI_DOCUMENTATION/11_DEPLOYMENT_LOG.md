# 11 — Deployment Log

## 📌 Deployment Overview

This document provides step-by-step deployment configurations and instructions for publishing **PrepAI** to production environments across **Vercel** (Frontend) and **Render** (Express Backend).

---

## ⚡ 1. Vercel Deployment (React Frontend)

- **Target URL**: Vercel Cloud Platform (`https://vercel.com/new`)
- **Repository Link**: `https://github.com/BinaryMindCore/PrepAI.git`

### Vercel Project Settings Configuration
- **Framework Preset**: `Vite`
- **Root Directory**: `FRONTEND` *(Important: Click "Edit" and specify `FRONTEND`)*
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### Vercel Environment Variables
| Key | Example Value | Description |
| :--- | :--- | :--- |
| `VITE_API_URL` | `https://prepai-backend.onrender.com` | Base URL of deployed Express backend API |

---

## ⚙️ 2. Render Deployment (Express Backend)

- **Target URL**: Render Cloud Service (`https://dashboard.render.com`)
- **Service Type**: Web Service

### Render Service Configuration
- **Root Directory**: `EXPRESS_BACKEND`
- **Environment**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start` (or `node server.js`)

### Render Environment Variables
| Key | Example Value | Description |
| :--- | :--- | :--- |
| `PORT` | `5000` | HTTP listening port |
| `ENV` | `production` | Production environment flag |
| `GEMINI_API_KEY` | `AQ.Ab8RN...` | Secret Google Gemini API Key |
| `MONGODB_URI` | `mongodb+srv://...` | Production MongoDB Atlas URI (Optional, falls back to NeDB) |

---

## 🚀 Deployment Verification Workflow
1. Verify frontend build locally using `npm run build` inside `FRONTEND/`.
2. Push commits to branch `main` on GitHub repo `BinaryMindCore/PrepAI.git`.
3. Trigger Render deploy for backend; verify health check at `https://<backend-url>/api/health`.
4. Trigger Vercel deploy for frontend; verify full-stack interaction across `/login`, `/dashboard`, and `/liveinterview`.
