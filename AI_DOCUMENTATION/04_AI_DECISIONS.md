# 04 — AI Architectural Decisions

## 📌 Architectural Decision Records (ADRs)

This document details key engineering and architectural decisions made during the development of **PrepAI**, explaining the context, options considered, decisions made, and consequences.

---

### ADR 01: Dual Storage Engine Architecture (MongoDB Mongoose + NeDB Fallback)

- **Context**: The backend required persistent data storage for user accounts, interview sessions, turns, and analytics evaluation reports. However, running a local MongoDB instance during hackathon development or zero-config deployment environments could lead to database connection failures.
- **Decision**: Implemented a hybrid database wrapper (`EXPRESS_BACKEND/models/db.js`). On startup, `connectDB()` attempts to connect to MongoDB via Mongoose with a 2000ms timeout. If connection succeeds, Mongoose models (`MongoSession`, `MongoTurn`, `MongoAnalytics`, `MongoUser`) handle operations. If MongoDB is unavailable, the application seamlessly switches to disk-backed NeDB datastores (`sessions.db`, `turns.db`, `analytics.db`, `users.db`).
- **Consequences**:
  - **Pros**: 100% zero-config fallback; application runs flawlessly locally out-of-the-box without requiring an active MongoDB daemon.
  - **Cons**: NeDB fallback uses asynchronous file queries that differ slightly in indexing performance compared to production MongoDB Atlas.

---

### ADR 02: Event-Driven Global UI State Synchronization (`CustomEvent`)

- **Context**: The frontend needed real-time UI synchronization across decoupled React components (e.g., updating user avatar/name in navbar when edited in Profile/Setting, triggering global toast notifications from any deeply nested child component, toggling dark mode styles).
- **Decision**: Standardized on browser native `window.dispatchEvent(new CustomEvent(...))` and `window.addEventListener(...)` listeners rather than pulling heavy state management libraries like Redux or Zustand.
  - Custom events introduced: `prepai-user-profile-update`, `prepai-notification`, `prepai-theme-change`, `prepai-language-change`, `open-ai-chat`.
- **Consequences**:
  - **Pros**: Zero external dependencies; instant cross-component communication; clean decoupled React code.
  - **Cons**: Event cleanup must be strictly managed inside `useEffect` return functions to avoid duplicate listeners.

---

### ADR 03: High-Contrast CSS Theme Architecture & Class Scoping

- **Context**: Switching between light and dark modes led to contrast issues where dark text was invisible against dark backgrounds or bright white text was washed out on light navbar/card backgrounds (e.g., logo text "Prep", performance score "82").
- **Decision**:
  1. Standardized dark mode activation via `html.dark` class toggling.
  2. Replaced fixed background gradients with Tailwind `bg-white dark:bg-[#12092b]` containers.
  3. Created explicit CSS helper classes in `App.css`: `.prep-logo-text` (forcing `#0f172a` in light, `#ffffff` in dark) and `.metric-hero-number` (forcing high contrast score numbers).
- **Consequences**:
  - **Pros**: Perfectly readable UI across both light and dark themes; visual excellence matching modern design guidelines.
  - **Cons**: Requires disciplined use of theme utility classes across all new component features.

---

### ADR 04: Structured Location & Coding Platform Profiles Schema

- **Context**: Initially, candidate profile location was stored as a single unstructured text string, and only LinkedIn profile URL was captured.
- **Decision**:
  1. Refactored location into structured components: `city` (City/District), `stateName` (State), `pincode` (PIN Code), and `country` (Country).
  2. Embedded an autocomplete suggestions menu for `country` leveraging a curated list of 140+ countries (`COUNTRIES_LIST`), activated on typing 2-3 characters.
  3. Expanded profile platform inputs into a 2x2 grid covering **LinkedIn**, **GitHub**, **LeetCode**, and **GeeksforGeeks (GFG)**, persisting to `localStorage` keys (`prepai_user_linkedin`, `prepai_user_github`, `prepai_user_leetcode`, `prepai_user_gfg`).
- **Consequences**:
  - **Pros**: Rich structured candidate context ready to be fed into Gemini AI prompts for hyper-tailored interview questions.
  - **Cons**: Slight increase in form state variables in `Profile.jsx` and `Setting.jsx`.

---

### ADR 05: Dynamic Host Resolution for Production Deployment (`API_HOST`)

- **Context**: Hardcoded `http://localhost:5000` URLs in `FRONTEND/src/services/api.js` prevented seamless deployment to Vercel/Render without manual code edits.
- **Decision**: Refactored `api.js` to initialize a single dynamic `API_HOST`:
  `const API_HOST = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : 'http://localhost:5000';`
  All endpoints consume `${API_HOST}/api/...`.
- **Consequences**:
  - **Pros**: Zero code changes needed when deploying to Vercel — simply set `VITE_API_URL` environment variable.
  - **Cons**: Developers must ensure `VITE_API_URL` prefix is configured in Vercel project settings.
