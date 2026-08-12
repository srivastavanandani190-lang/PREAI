# 12 — Errors & Fixes Log

## 📌 Troubleshooting & Bug Resolution Record

This document records resolved technical bugs, UI contrast fixes, navigation issues, and runtime error tracebacks encountered during the development of PrepAI.

---

## 🛠️ Resolved Issues

### Issue 01: Top Navbar Logo Text "Prep" Washed Out in Light Mode
- **Symptom**: In Light Mode, the text "Prep" in the "Prep AI" header logo appeared white against a light/white top navbar background, rendering it invisible.
- **Root Cause**: Logo text lacked explicit high-contrast theme-aware color styling across header elements.
- **Fix**: Defined `.prep-logo-text` CSS class in `FRONTEND/src/App.css` forcing `#0f172a` in Light Mode and `#ffffff` in Dark Mode. Updated logo markup across `Dashboard.jsx`, `Profile.jsx`, `Setting.jsx`, `History.jsx`, `Mockinterview.jsx`, and `Home.jsx`.
- **Result**: Logo text "Prep AI" is crisp and 100% legible in both light and dark themes.

---

### Issue 02: Performance Trend Score "82" Washed Out in Light Mode
- **Symptom**: On the Dashboard Performance Trend card, the score "82" appeared white against a white background when switching to Light Mode.
- **Root Cause**: Performance Trend card container was styled with a fixed white background and text styling did not adapt to Light Mode.
- **Fix**: Replaced fixed background styling with Tailwind theme classes `bg-white dark:bg-[#12092b] border border-gray-100 dark:border-purple-900/40` and added `.metric-hero-number` rule in `App.css`.
- **Result**: Metric score number "82" displays in dark navy `#0f172a` in Light Mode and bright white in Dark Mode.

---

### Issue 03: Profile Photo Click on Settings Page Resulted in Blank Page
- **Symptom**: Clicking the top-right navbar profile photo while on `/setting` caused the application to render a blank white screen.
- **Root Cause**: Dropdown menu state toggle triggered unhandled navigation or state evaluation errors when `isDropdownOpen` state interacted with router handlers.
- **Fix**: Updated `Setting.jsx` navbar profile trigger and dropdown menu links to safely toggle `setIsDropdownOpen(false)` and use standard `<Link to="...">` components with valid fallbacks.
- **Result**: Navbar profile photo dropdown works smoothly on `/setting` without blank screen crashes.

---

### Issue 04: Hardcoded `localhost:5000` URLs Failed in Vercel Production Deployments
- **Symptom**: Frontend API calls in production targeted `http://localhost:5000`, causing Network ERR_CONNECTION_REFUSED errors on Vercel.
- **Root Cause**: Base URL constant in `FRONTEND/src/services/api.js` was statically defined as `'http://localhost:5000'`.
- **Fix**: Updated `api.js` to dynamically initialize:
  `const API_HOST = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : 'http://localhost:5000';`
- **Result**: Seamless fallback to localhost during development while automatically using Vercel's `VITE_API_URL` environment variable in production.

---

### Issue 05: NeDB File Lock & Database Connection Warnings
- **Symptom**: When running backend without MongoDB running, warning logs appeared during datastore operations.
- **Root Cause**: Mongoose connection attempt timed out without fallback state handling.
- **Fix**: Added `serverSelectionTimeoutMS: 2000` to `mongoose.connect()` in `EXPRESS_BACKEND/models/db.js` and wrapped operations with `isMongoConnected` flag checking to automatically route queries to NeDB datastores.
- **Result**: Zero-crash startup regardless of MongoDB availability.
