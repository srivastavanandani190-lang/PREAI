# 10 — Authentication Log

## 📌 Overview

**PrepAI** incorporates a flexible authentication system supporting both client-side **Firebase Auth** initialization and server-side **Express JWT + bcrypt** account management.

---

## 🔐 Auth Architecture

```
                                  ┌───────────────────────────┐
                                  │      Client Login UI      │
                                  │       (Login.jsx)         │
                                  └─────────────┬─────────────┘
                                                │
                                                │ POST /api/auth/login
                                                ▼
                                  ┌───────────────────────────┐
                                  │   Express authRoutes.js   │
                                  └─────────────┬─────────────┘
                                                │
                                                │ Verify Password via bcrypt.compare()
                                                ▼
                                  ┌───────────────────────────┐
                                  │  Generate JWT Bearer Token│
                                  └─────────────┬─────────────┘
                                                │
                                                │ Return token & user object
                                                ▼
                                  ┌───────────────────────────┐
                                  │ Save to localStorage      │
                                  │   (prepai_token, user)    │
                                  └───────────────────────────┘
```

---

## 🔑 Authentication Mechanisms

### 1. Express JWT & Bcrypt Local Auth (`EXPRESS_BACKEND/routes/authRoutes.js`)
- **Password Hashing**: Passwords are hashed before database insertion using `bcryptjs` with a salt round of 10.
- **JWT Token Signing**: Generates signed JSON Web Tokens (`jsonwebtoken`) containing user ID and email payload with a 7-day expiration.
- **Auth Guard Middleware (`authMiddleware.js`)**: Extracts `Bearer <token>` from HTTP `Authorization` request headers, verifies validity, and populates `req.user`.

### 2. Client-Side Firebase Initialization (`FRONTEND/src/firebase.js`)
- Initializes Firebase Web App SDK (`firebase/app`, `firebase/auth`, `firebase/firestore`).
- Configured with project credentials (`prepai-1691c`).
- Exports `auth` and `db` instances for web auth capabilities.

### 3. Client Navigation Protection (`ProtectedRoute.jsx`)
- Wraps protected application routes (`/dashboard`, `/mockinterview`, `/liveinterview`, `/history`, `/profile`, `/setting`).
- Inspects `localStorage.getItem('prepai_token')` or active user session. If unauthenticated, seamlessly redirects to `/login`.
