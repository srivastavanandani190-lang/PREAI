# 15 — File Change History

## 📌 File System Map & Revision Summary

This document records the file structure map of the repository along with the functional history of modified files.

---

## 📁 Repository Directory Structure

```
AGENTICAI/
├── .gitignore                         # Root Git ignore rules (secrets, node_modules, db files)
├── README.md                          # Root project README (UNTOUCHED byte-for-byte)
├── AI_DOCUMENTATION/                  # Central AI & Development Archive
├── EXPRESS_BACKEND/                   # Node.js + Express Backend Root
│   ├── .env                           # Local environment secrets (IGNORED)
│   ├── .env.example                   # Environment template for team
│   ├── package.json                   # Backend dependencies & npm scripts
│   ├── package-lock.json              # Dependency lockfile
│   ├── server.js                      # Main Express server entry point
│   ├── seed_sessions.js               # Database seeding utility
│   ├── models/
│   │   └── db.js                      # Dual Mongoose MongoDB + NeDB fallback datastore wrapper
│   ├── middleware/
│   │   └── authMiddleware.js          # JWT authentication middleware
│   ├── routes/
│   │   ├── authRoutes.js              # Auth endpoints (login, register, change password)
│   │   ├── interviewRoutes.js         # AI interview simulation, turns, analytics APIs
│   │   ├── dashboardRoutes.js         # Overview metrics & progress analytics APIs
│   │   └── chatRoutes.js              # Gemini AI chat assistant API
│   ├── services/
│   │   ├── geminiService.js           # Google Gemini AI SDK interface & question banks
│   │   └── storageService.js          # File storage utilities
│   ├── data/                          # Local persistent NeDB datastores (IGNORED)
│   │   ├── users.db
│   │   ├── sessions.db
│   │   ├── turns.db
│   │   └── analytics.db
│   └── uploads/                       # Candidate audio uploads folder
│       └── .gitkeep
└── FRONTEND/                          # Vite + React Frontend Root
    ├── .gitignore                     # Frontend build ignore rules
    ├── .oxlintrc.json                 # Oxlint linter config
    ├── README.md                      # Frontend sub-README (UNTOUCHED)
    ├── index.html                     # HTML root template with Material Symbols fonts
    ├── vite.config.js                 # Vite build configuration
    ├── tailwind.config.js             # Tailwind CSS theme extension rules
    ├── package.json                   # Frontend dependencies
    ├── package-lock.json              # Frontend lockfile
    ├── public/                        # Static assets (favicons, icons)
    └── src/
        ├── App.css                    # Theme classes (.prep-logo-text, .metric-hero-number)
        ├── App.jsx                    # Main router & app wrapper
        ├── firebase.js                # Firebase Auth & Firestore client init
        ├── index.css                  # Tailwind directives
        ├── main.jsx                   # React 18 DOM mount entry point
        ├── assets/                    # Static image assets
        ├── pages/                     # Clean page view wrappers
        ├── utils/
        │   └── theme.js               # Theme helper function
        ├── services/
        │   ├── api.js                 # Dynamic API_HOST fetch client with VITE_API_URL fallback
        │   └── languageService.js     # Internationalization translations dictionary
        └── components/                # React application components
            ├── AIChatbotModal.jsx     # AI career copilot drawer
            ├── Dashboard.jsx          # Dashboard metrics & streak counter
            ├── Footer.jsx             # Public footer bar
            ├── History.jsx            # Transcript history viewer
            ├── Home.jsx               # Landing page UI
            ├── Liveinterview.jsx      # Voice/text real-time interview room
            ├── Login.jsx              # Clean email/password authentication
            ├── Mockinterview.jsx      # Category setup launcher
            ├── NotificationCenter.jsx # CustomEvent toast manager
            ├── Profile.jsx            # Location autocomplete, platform links grid, resume manager
            ├── ProtectedRoute.jsx     # Navigation guard
            ├── Setting.jsx            # Account settings & password modal
            └── ThemeToggle.jsx        # Theme switch button
```

---

## 📜 Key File Change Highlights

1. **`EXPRESS_BACKEND/models/db.js`**: Introduced hybrid database wrapper providing instant fallback from MongoDB Mongoose to persistent NeDB disk datastores.
2. **`FRONTEND/src/services/api.js`**: Refactored static `localhost:5000` URLs into dynamic `API_HOST` resolving via `import.meta.env.VITE_API_URL`.
3. **`FRONTEND/src/components/Profile.jsx`**: Added country autocomplete suggestions (`COUNTRIES_LIST`), structured location input fields (City, State, PIN Code, Country), resume Data URL upload/download handlers, and 2x2 grid for LinkedIn, GitHub, LeetCode, and GFG profile URLs.
4. **`FRONTEND/src/components/Setting.jsx`**: Fixed navbar avatar click blank screen bug, added persistent password change modal, and integrated coding platform profiles syncing.
5. **`FRONTEND/src/components/Login.jsx`**: Removed Google & GitHub social OAuth buttons and divider line for a streamlined auth interface.
6. **`FRONTEND/src/App.css`**: Added `.prep-logo-text` and `.metric-hero-number` high-contrast rules fixing text washed out in light mode.
