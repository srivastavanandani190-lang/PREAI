# 03 — Prompt History

## 📌 Overview

This document archives the actual prompts provided by the user during the pair-programming development and refinement phases of **PrepAI**. Every prompt is listed with its date, purpose, AI tool used, resulting implementation, affected files, and completion status.

---

## 📜 Recorded User Prompts

### Prompt 01
- **Date**: 2026-08-08
- **Purpose**: System Notification Event Integration
- **AI Tool**: Antigravity Assistant (Gemini / Claude Opus)
- **Prompt**: `"also give me the notification regarding it"`
- **Result**: Implemented global `prepai-notification` CustomEvent dispatcher and wired it into `NotificationCenter.jsx` to display interactive toast alerts.
- **Files Affected**: `FRONTEND/src/components/NotificationCenter.jsx`, `FRONTEND/src/components/Profile.jsx`, `FRONTEND/src/components/Setting.jsx`
- **Status**: Completed

---

### Prompt 02
- **Date**: 2026-08-08
- **Purpose**: Navbar Profile Avatar Click Blank Page Fix
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"when i am on setting page when i click on profile photo on top right corner the website page become blank"`
- **Result**: Fixed dropdown state toggle and router navigation in `Setting.jsx`, preventing `undefined` state crashes when clicking the navbar profile photo.
- **Files Affected**: `FRONTEND/src/components/Setting.jsx`
- **Status**: Completed

---

### Prompt 03
- **Date**: 2026-08-08
- **Purpose**: Personal Information Age & Sex Fields Addition
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"make this page working all add the section of age and sex"`
- **Result**: Added `age` and `sex` dropdown/input state handlers and persisted them to `localStorage` (`prepai_user_age`, `prepai_user_sex`).
- **Files Affected**: `FRONTEND/src/components/Profile.jsx`
- **Status**: Completed

---

### Prompt 04
- **Date**: 2026-08-08
- **Purpose**: Preparation Streak Calculation Logic
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"Preparation Streak should be according to no of interview"`
- **Result**: Updated `Dashboard.jsx` streak calculation logic so that streak days dynamic formula evaluates directly based on total completed candidate interview count.
- **Files Affected**: `FRONTEND/src/components/Dashboard.jsx`
- **Status**: Completed

---

### Prompt 05
- **Date**: 2026-08-08
- **Purpose**: Location Breakdown Expansion (City, State, PIN Code, Country)
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"add country pin code state and city or district in location"`
- **Result**: Replaced monolithic location string with structured input fields for City/District, State, PIN Code, and Country with full `localStorage` persistence.
- **Files Affected**: `FRONTEND/src/components/Profile.jsx`
- **Status**: Completed

---

### Prompt 06
- **Date**: 2026-08-08
- **Purpose**: Country Autocomplete Suggestions Feature
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"country name should be suggested as we write the 2 to 3 letters"`
- **Result**: Embedded a dataset of 140+ countries (`COUNTRIES_LIST`) with an interactive filtered suggestion menu appearing upon typing 2-3 letters.
- **Files Affected**: `FRONTEND/src/components/Profile.jsx`
- **Status**: Completed

---

### Prompt 07
- **Date**: 2026-08-08
- **Purpose**: Top Navbar Logo Light Mode Contrast Fix
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"unable to see prep in light mode"`
- **Result**: Added `.prep-logo-text` CSS rule in `App.css` enforcing `#0f172a` color in light mode and `#ffffff` in dark mode across header navbars.
- **Files Affected**: `FRONTEND/src/App.css`, `FRONTEND/src/components/Dashboard.jsx`, `Profile.jsx`, `Setting.jsx`, `History.jsx`, `Mockinterview.jsx`, `Home.jsx`
- **Status**: Completed

---

### Prompt 08
- **Date**: 2026-08-08
- **Purpose**: Performance Trend Metric Score Contrast Fix
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"82 is not visible"`
- **Result**: Replaced hardcoded white background with theme-aware border/bg classes and added `.metric-hero-number` rule to ensure metric numbers are fully legible in light mode.
- **Files Affected**: `FRONTEND/src/App.css`, `FRONTEND/src/components/Dashboard.jsx`
- **Status**: Completed

---

### Prompt 09
- **Date**: 2026-08-08
- **Purpose**: Professional Context Section Functionality
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"make this also working"`
- **Result**: Implemented resume Data URL upload (`FileReader`), local file download trigger, LinkedIn URL & Experience Summary persistence, and green notification toast alert.
- **Files Affected**: `FRONTEND/src/components/Profile.jsx`
- **Status**: Completed

---

### Prompt 10
- **Date**: 2026-08-09
- **Purpose**: Coding & Professional Profile Links Grid
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"give the place to add linkedin , github leetcode and gfg platform in this section"`
- **Result**: Added 4 dedicated profile link inputs for LinkedIn, GitHub, LeetCode, and GeeksforGeeks across both `Profile.jsx` and `Setting.jsx` with full `localStorage` syncing.
- **Files Affected**: `FRONTEND/src/components/Profile.jsx`, `FRONTEND/src/components/Setting.jsx`
- **Status**: Completed

---

### Prompt 11
- **Date**: 2026-08-09
- **Purpose**: Social OAuth Buttons Removal
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"remove the google and github sign in"`
- **Result**: Removed Google & GitHub buttons and `"Or continue with"` divider line from `Login.jsx` to create a clean email/password auth interface.
- **Files Affected**: `FRONTEND/src/components/Login.jsx`
- **Status**: Completed

---

### Prompt 12
- **Date**: 2026-08-09
- **Purpose**: GitHub Repository Structured Push Guide & Command Execution
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"This is my project folder. I want to push it on my GitHub for the hackathon of ABTalks... I want to commit step-by-step to each login pages... repo link -> https://github.com/BinaryMindCore/PrepAI.git"`
- **Result**: Created root `.gitignore`, `.env.example`, structured codebase into 15 logical commits, rebased remote `main`, and pushed cleanly to GitHub org.
- **Files Affected**: `.gitignore`, `EXPRESS_BACKEND/.env.example`, entire Git repository
- **Status**: Completed

---

### Prompt 13
- **Date**: 2026-08-09
- **Purpose**: Vercel & Render Deployment Details & Dynamic Host Setup
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"give me all the links and detail"`
- **Result**: Updated `FRONTEND/src/services/api.js` to dynamically resolve `API_HOST` via `import.meta.env.VITE_API_URL`, pushed to GitHub, and provided comprehensive Vercel & Render deployment settings.
- **Files Affected**: `FRONTEND/src/services/api.js`
- **Status**: Completed

---

### Prompt 14
- **Date**: 2026-08-09
- **Purpose**: AI Documentation Archive Creation
- **AI Tool**: Antigravity Assistant
- **Prompt**: `"I want you to create a complete, well-structured AI/development documentation archive for this project..."`
- **Result**: Created `AI_DOCUMENTATION/` folder hierarchy containing 19 detailed documentation markdown files and 7 reusable prompt files without modifying root `README.md`.
- **Files Affected**: `AI_DOCUMENTATION/*`
- **Status**: In Progress / Completing

---

## 🔍 Historical Note
*All prompts listed above are recorded verbatim from the active agent conversation transcript and trajectory logs. Earlier unrecorded initial prompt history is denoted as "Exact prompt unavailable from accessible project history."*
