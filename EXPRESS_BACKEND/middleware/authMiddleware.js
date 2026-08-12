import jwt from 'jsonwebtoken';
import { db } from '../models/db.js';

const JWT_SECRET = process.env.JWT_SECRET || 'prepai_super_secret_jwt_key_2026';

/**
 * Generates JWT token for user authentication.
 */
export function generateToken(user) {
  const userId = user._id || user.id || user.email;
  return jwt.sign(
    { userId, email: user.email },
    JWT_SECRET,
    { expiresIn: '30d' }
  );
}

/**
 * Auto-Association Middleware (requireAuth):
 * 1. Extracts JWT token from Authorization header (Bearer <token>).
 * 2. If valid: Attaches req.user = { id, email }.
 * 3. If unauthenticated: Auto-creates a guest account on the fly so no progress is lost.
 */
export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    let token = null;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else if (req.query && req.query.token) {
      token = req.query.token;
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = { id: decoded.userId, email: decoded.email };
        return next();
      } catch (tokenErr) {
        console.warn('[Auth Middleware] Invalid token, initiating auto-guest fallback:', tokenErr.message);
      }
    }

    // Auto-association guest fallback: Create or locate guest user so progress is never lost
    const guestUserId = req.body?.userId || `guest_${Date.now()}`;
    const guestEmail = `${guestUserId}@prepai.ai`;
    
    let user = await db.findUserByEmail(guestEmail);
    if (!user) {
      user = await db.createUser({ email: guestEmail, passwordHash: 'guest_auto_pass' });
    }

    const id = user._id || user.id || guestUserId;
    req.user = { id, email: user.email };
    next();
  } catch (err) {
    console.error('[Auth Middleware] Error in requireAuth:', err.message);
    req.user = { id: 'guest_user', email: 'guest@prepai.ai' };
    next();
  }
}
