import express from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../models/db.js';
import { generateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * POST /api/auth/login
 * Frictionless "accept-any-credentials" login endpoint:
 * - Accepts any valid email (containing '@') and non-empty password.
 * - Auto-registers new user if not found in database.
 * - Authenticates immediately and returns JWT token + user details.
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validation
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address containing @.'
      });
    }

    if (!password || typeof password !== 'string' || password.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Password string cannot be empty.'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // 2. Check Database for Existing User
    let user = await db.findUserByEmail(normalizedEmail);

    if (user) {
      // If user exists and has a passwordHash, verify the password
      if (user.passwordHash) {
        const isMatch = bcrypt.compareSync(password, user.passwordHash);
        if (!isMatch) {
          return res.status(401).json({
            success: false,
            error: 'Incorrect password for this account. Please try again.'
          });
        }
      }
      // Update last login timestamp
      await db.updateUserLogin(normalizedEmail);
    } else {
      // User does NOT exist: Auto-register account with hashed password
      const passwordHash = bcrypt.hashSync(password, 10);
      user = await db.createUser({
        email: normalizedEmail,
        passwordHash
      });
      console.log(`[Auth Router] Registered new user account: ${normalizedEmail}`);
    }

    // 3. Generate JWT Session Token
    const token = generateToken(user);
    const id = user._id || user.id || normalizedEmail;

    return res.status(200).json({
      success: true,
      message: 'Authentication successful.',
      token,
      user: {
        id,
        email: user.email
      }
    });
  } catch (err) {
    console.error('[Auth Router] Error during login:', err.message);
    res.status(500).json({
      success: false,
      error: 'Authentication failed due to server error.'
    });
  }
});

/**
 * POST /api/auth/change-password
 * Updates account password in database & validates current password.
 */
router.post('/change-password', async (req, res) => {
  try {
    const { email, currentPassword, newPassword } = req.body;

    if (!email || !newPassword || typeof newPassword !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Email and new password are required.'
      });
    }

    if (newPassword.trim().length < 4) {
      return res.status(400).json({
        success: false,
        error: 'New password must be at least 4 characters long.'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    let user = await db.findUserByEmail(normalizedEmail);

    // Validate current password if user exists with a passwordHash
    if (user && user.passwordHash && currentPassword) {
      const isCurrentMatch = bcrypt.compareSync(currentPassword, user.passwordHash);
      if (!isCurrentMatch) {
        return res.status(400).json({
          success: false,
          error: 'Current password is incorrect. Please check and try again.'
        });
      }
    }

    const newPasswordHash = bcrypt.hashSync(newPassword.trim(), 10);

    if (user) {
      await db.updateUserPassword(normalizedEmail, newPasswordHash);
    } else {
      user = await db.createUser({
        email: normalizedEmail,
        passwordHash: newPasswordHash
      });
    }

    console.log(`[Auth Router] Password successfully changed for account: ${normalizedEmail}`);

    return res.status(200).json({
      success: true,
      message: 'Password updated successfully.'
    });
  } catch (err) {
    console.error('[Auth Router] Error changing password:', err.message);
    return res.status(500).json({
      success: false,
      error: 'Failed to update password server-side.'
    });
  }
});

/**
 * POST /api/auth/logout
 * Server-side logout endpoint
 */
router.post('/logout', (req, res) => {
  try {
    res.clearCookie('token');
    res.clearCookie('sessionId');
    return res.status(200).json({
      success: true,
      message: 'Successfully logged out and session cleared.'
    });
  } catch (err) {
    console.error('[Auth Router] Logout error:', err.message);
    return res.status(500).json({
      success: false,
      error: 'Logout failed server-side.'
    });
  }
});

export default router;
