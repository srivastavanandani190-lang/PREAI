import express from 'express';
import { db } from '../models/db.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * GET /api/profile
 * Retrieves the authenticated user's profile data
 */
router.get('/', requireAuth, async (req, res) => {
  try {
    let user = await db.findUserByEmail(req.user.email);
    if (!user) {
      user = await db.createUser({ email: req.user.email, passwordHash: 'auto_restored' });
    }
    return res.status(200).json({ success: true, profile: user.profile || {} });
  } catch (err) {
    console.error('[Profile Router] GET Error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to retrieve profile' });
  }
});

/**
 * PUT /api/profile
 * Updates the user's profile data
 */
router.put('/', requireAuth, async (req, res) => {
  try {
    const { profileData } = req.body;
    if (!profileData) {
      return res.status(400).json({ success: false, error: 'profileData is required' });
    }

    const updatedUser = await db.updateUserProfile(req.user.email, profileData);
    if (!updatedUser) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    return res.status(200).json({ success: true, message: 'Profile updated successfully', profile: updatedUser.profile });
  } catch (err) {
    console.error('[Profile Router] PUT Error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to update profile' });
  }
});

export default router;
