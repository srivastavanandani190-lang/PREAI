# Deployment Reusable Prompts

## 1. Multi-Commit Git Archival Prompt

### Purpose
Guides structuring an uncommitted monolithic codebase into clean, logical commit layers for a hackathon GitHub repository.

### Prompt
```text
Help me push my full-stack repository to GitHub with clean, structured commits:
1. Create a root-level .gitignore excluding node_modules, .env secrets, dist, and database files.
2. Create .env.example with placeholder environment variables for teammates.
3. Organize source code into logical commits (Project setup, Backend core, Routes, AI engine, Frontend foundation, Pages, Shared components).
4. Rename branch to main, handle rebase if remote has initial files, and push cleanly to remote URL.
```

---

## 2. Dynamic API Host Configuration Prompt for Vercel

### Purpose
Refactors frontend fetch calls to dynamically adapt API endpoints between local dev and Vercel production.

### Prompt
```text
Refactor FRONTEND/src/services/api.js to support dynamic backend host resolution:
1. Define API_HOST using import.meta.env.VITE_API_URL || 'http://localhost:5000'.
2. Prepend ${API_HOST} to all backend endpoints (/api/interview, /api/auth, /api/dashboard, /api/chat).
3. Verify that setting VITE_API_URL in Vercel project settings routes all client traffic to the deployed Render backend without code modifications.
```
