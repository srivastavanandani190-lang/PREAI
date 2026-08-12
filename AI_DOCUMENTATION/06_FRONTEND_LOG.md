# 06 — Frontend Engineering Log

## 📌 Overview

The frontend of **PrepAI** is built with **React 18**, **Vite 8**, **Tailwind CSS**, and **React Router DOM v7**, prioritizing high-contrast aesthetic design, responsive layouts, fast rendering, and smooth event-driven interactions.

---

## 📁 Component Hierarchy & Responsibilities

```
FRONTEND/src/
├── main.jsx                       # Application entry point & React DOM root
├── App.jsx                        # Central Router & Layout Wrapper
├── App.css                        # Theme CSS variables & custom utility classes
├── index.css                      # Tailwind directive imports & base styles
├── firebase.js                    # Firebase Client SDK initialization
├── utils/
│   └── theme.js                   # Theme switcher utility helper
├── services/
│   ├── api.js                     # Centralized API fetch client with dynamic host resolution
│   └── languageService.js         # Translation dictionary & i18n helper
├── pages/                         # Page wrapper components for router clean separation
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   ├── MockinterviewPage.jsx
│   ├── LiveinterviewPage.jsx
│   ├── HistoryPage.jsx
│   ├── ProfilePage.jsx
│   └── SettingPage.jsx
└── components/                    # Feature components containing full business & UI logic
    ├── Home.jsx                   # Public landing page with features showcase
    ├── Login.jsx                  # Direct email/password auth form
    ├── Dashboard.jsx              # Analytics cards, score hero, streak counter
    ├── Mockinterview.jsx          # Interview category selection & session initialization
    ├── Liveinterview.jsx          # Voice/text real-time interview room with Gemini
    ├── History.jsx                # Filterable transcript history & detailed scoring
    ├── Profile.jsx                # Profile, location autocomplete, platform links, resume manager
    ├── Setting.jsx                # Account management, password modal, theme/language preferences
    ├── ProtectedRoute.jsx         # Auth guard redirecting unauthenticated traffic to /login
    ├── Footer.jsx                 # Public footer component
    ├── ThemeToggle.jsx            # Dark/light theme switch button
    ├── NotificationCenter.jsx     # Event-driven toast notification manager
    └── AIChatbotModal.jsx         # Floating drawer AI career copilot modal
```

---

## 🎨 Theme & UI Design Tokens

### Color Palette (Tailwind + CSS Variables)
- **Dark Mode Background**: `#090417`
- **Dark Mode Surface Cards**: `#12092b` / `#1a0e3b`
- **Light Mode Background**: `#f8fafc`
- **Light Mode Surface Cards**: `#ffffff`
- **Primary Color**: `#7c3aed` / `#6d28d9` (Purple Accent)
- **Success Color**: `#10b981` (Emerald)
- **Text High-Contrast Helpers**: `.prep-logo-text` and `.metric-hero-number`

---

## 🔄 State Management Architecture

- **Local State**: Managed via standard React `useState` hooks for input fields, tab selection, modal visibilities, and loading indicators.
- **Persistent State**: Synced to browser `localStorage` under namespaced keys:
  - `prepai_token`: JWT authentication token
  - `prepai_user`: User account JSON object
  - `prepai_theme`: Theme setting ('dark' | 'light')
  - `prepai_language`: Selected interface language
  - `prepai_user_firstName`, `lastName`, `email`, `avatar`
  - `prepai_user_age`, `sex`, `city`, `state`, `pincode`, `country`
  - `prepai_user_linkedin`, `github`, `leetcode`, `gfg`
  - `prepai_user_summary`, `resume_name`, `resume_updated`, `resume_data`
- **Global Event Bus**: Components communicate asynchronously using `window.dispatchEvent(new CustomEvent(...))`:
  - `prepai-user-profile-update`
  - `prepai-notification`
  - `prepai-theme-change`
  - `prepai-language-change`
  - `open-ai-chat`
