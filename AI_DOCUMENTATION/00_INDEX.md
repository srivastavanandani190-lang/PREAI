# PrepAI — AI & Development Documentation Archive Index

Welcome to the central documentation hub for **PrepAI**, an AI-powered voice and text mock interview preparation platform built for the ABTalks Hackathon.

This documentation archive records all architectural design decisions, full-stack implementation details, AI integration patterns, error resolution logs, prompt strategies, and deployment configurations.

---

## 📂 Archive Table of Contents

| File | Document Name | Summary / Purpose |
| :--- | :--- | :--- |
| [`01_PROJECT_OVERVIEW.md`](./01_PROJECT_OVERVIEW.md) | **Project Overview** | High-level system architecture, core features, tech stack (React + Express + Gemini AI), and product goals. |
| [`02_AI_DEVELOPMENT_HISTORY.md`](./02_AI_DEVELOPMENT_HISTORY.md) | **AI Development History** | Chronological record of git commits, development milestones, and AI assistance trajectories. |
| [`03_PROMPT_HISTORY.md`](./03_PROMPT_HISTORY.md) | **Prompt History** | Documented prompts used during pair programming, feature additions, and bug fixes. |
| [`04_AI_DECISIONS.md`](./04_AI_DECISIONS.md) | **AI Architectural Decisions** | Key engineering decisions (e.g., NeDB + Mongoose hybrid DB, global custom events, theme contrast). |
| [`05_IMPLEMENTATION_LOG.md`](./05_IMPLEMENTATION_LOG.md) | **Implementation Log** | Comprehensive full-stack feature engineering log across frontend and backend layers. |
| [`06_FRONTEND_LOG.md`](./06_FRONTEND_LOG.md) | **Frontend Engineering Log** | React 18 component structure, Tailwind CSS styling system, reactive state management, and page layouts. |
| [`07_BACKEND_LOG.md`](./07_BACKEND_LOG.md) | **Backend Engineering Log** | Node.js & Express server configuration, route architecture, controller logic, and middleware pipeline. |
| [`08_API_AND_INTEGRATION_LOG.md`](./08_API_AND_INTEGRATION_LOG.md) | **API & AI Integration Log** | Google Gemini Generative AI SDK setup, prompt templates, evaluation algorithms, and endpoint mapping. |
| [`09_DATABASE_LOG.md`](./09_DATABASE_LOG.md) | **Database Log** | Dual database engine design (MongoDB via Mongoose with NeDB persistent file fallback). |
| [`10_AUTHENTICATION_LOG.md`](./10_AUTHENTICATION_LOG.md) | **Authentication Log** | Client-side Firebase Auth initialization alongside Express JWT & bcrypt local account management. |
| [`11_DEPLOYMENT_LOG.md`](./11_DEPLOYMENT_LOG.md) | **Deployment Log** | Multi-target deployment guides for Vercel (Frontend) and Render (Express Backend). |
| [`12_ERRORS_AND_FIXES.md`](./12_ERRORS_AND_FIXES.md) | **Errors & Fixes Log** | Troubleshooting log covering theme contrast bugs, profile state null-pointer prevention, and routing fixes. |
| [`13_TESTING_LOG.md`](./13_TESTING_LOG.md) | **Testing & Verification Log** | Vite production bundle builds, headless browser automation subagent tests, and UI verification. |
| [`14_ENVIRONMENT_CONFIGURATION.md`](./14_ENVIRONMENT_CONFIGURATION.md) | **Environment Configuration** | Environment variables schema (`.env`, `.env.example`, `VITE_API_URL`), secrets safety guidelines. |
| [`15_FILE_CHANGE_HISTORY.md`](./15_FILE_CHANGE_HISTORY.md) | **File Change History** | Detailed file directory breakdown, modifications history, and codebase mapping. |
| [`16_AI_TOOLS_AND_WORKFLOW.md`](./16_AI_TOOLS_AND_WORKFLOW.md) | **AI Tools & Workflow** | Agentic AI pair programming workflow (Antigravity CLI, Browser Subagents, Git automation). |
| [`17_CURRENT_PROJECT_STATE.md`](./17_CURRENT_PROJECT_STATE.md) | **Current Project State** | Audit of existing repository state, completed requirements, and production readiness. |
| [`18_NEXT_STEPS.md`](./18_NEXT_STEPS.md) | **Next Steps & Roadmap** | Future enhancement recommendations (WebRTC voice streaming, audio waveform visualizer, PDF export). |
| [`prompts/README.md`](./prompts/README.md) | **Reusable Prompt Archive** | Categorized reusable prompts for Frontend, Backend, Deployment, Debugging, UI/UX, and General tasks. |

---

## 🛠️ Technology Stack Overview

- **Frontend**: React 18, Vite 8, Tailwind CSS, React Router DOM v7, Firebase Web SDK v11, Material Symbols.
- **Backend**: Node.js, Express.js, `@google/generative-ai` (Gemini API), Multer, jsonwebtoken, bcryptjs.
- **Data Layer**: Mongoose (MongoDB) + `nedb-promises` (Local File-based JSON Database Fallback).
- **Tooling & Build**: Vite, Git, Vercel, Render.
