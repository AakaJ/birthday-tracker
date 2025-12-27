import express from 'express';
import Family from '../schemas/family.schema';
import Invite from '../schemas/inviteSchema';
import crypto from 'crypto';
import dotenv from "dotenv";
dotenv.config({
    quiet: true
})

const FRONTEND_URL = process.env.FRONTEND_URL;
const router = express.Router();

// Middleware to check authentication
function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
}

// Generate secure token
function generateInviteToken() {
  return crypto.randomBytes(32).toString('hex');
}

// CREATE: Generate an invite link
router.post('/families/:familyId/invites', requireAuth, async (req, res) => {
  try {
    const { familyId } = req.params;
    const { expiresInHours = 24 } = req.body;
    const userId = req.user._id; // Get from authenticated user

    // Verify family exists
    const family = await Family.findById(familyId);
    if (!family) {
      return res.status(404).json({ error: 'Family not found' });
    }

    // Verify user is a family admin
    if (!family.family_admin.some(adminId => adminId.toString() === userId.toString())) {
      return res.status(403).json({ error: 'Only family admins can create invites' });
    }

    const token = generateInviteToken();
    const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000);

    const invite = await Invite.create({
      token,
      familyId,
      createdBy: userId,
      expiresAt
    });

    const inviteLink = `${FRONTEND_URL}/invite/${token}`;

    res.json({
      inviteLink,
      token,
      expiresAt: invite.expiresAt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ: Get invite details (before accepting)
router.get('/invites/:token', async (req, res) => {
  try {
    const { token } = req.params;

    const invite = await Invite.findOne({ token }).populate('familyId', 'family_name');

    if (!invite) {
      return res.status(404).json({ error: 'Invite not found' });
    }

    if (invite.used) {
      return res.status(400).json({ error: 'Invite has already been used' });
    }

    if (new Date() > invite.expiresAt) {
      return res.status(400).json({ error: 'Invite has expired' });
    }

    res.json({
      familyName: invite.familyId.family_name,
      familyId: invite.familyId._id,
      expiresAt: invite.expiresAt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ACCEPT: Use the invite to join family (ONE-TIME USE) - NO AUTH REQUIRED
router.post('/invites/:token/accept', async (req, res) => {
  try {
    const { token } = req.params;
    const { name, email, birthday } = req.body;

    // Use findOneAndUpdate with atomic operation to prevent race conditions
    const invite = await Invite.findOneAndUpdate(
      { 
        token,
        used: false, // Only match if not used
        expiresAt: { $gt: new Date() } // Only match if not expired
      },
      { 
        $set: {
          used: true,
          usedAt: new Date()
        }
      },
      { new: false } // Return original document
    ).populate('familyId', 'family_name');

    if (!invite) {
      // Could be: not found, already used, or expired
      const checkInvite = await Invite.findOne({ token });
      
      if (!checkInvite) {
        return res.status(404).json({ error: 'Invite not found' });
      }
      if (checkInvite.used) {
        return res.status(400).json({ error: 'Invite has already been used' });
      }
      if (new Date() > checkInvite.expiresAt) {
        return res.status(400).json({ error: 'Invite has expired' });
      }
    }

    // Add user to family members array
    await Family.findByIdAndUpdate(
      invite.familyId._id,
      {
        $push: {
          members: {
            name,
            email,
            birthday: new Date(birthday)
          }
        }
      }
    );

    res.json({
      success: true,
      familyId: invite.familyId._id,
      familyName: invite.familyId.family_name,
      message: 'Successfully joined family'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE: Revoke an invite
router.delete('/invites/:token', requireAuth, async (req, res) => {
  try {
    const { token } = req.params;
    const userId = req.user._id;

    // Find the invite first to check permissions
    const invite = await Invite.findOne({ token, used: false });
    
    if (!invite) {
      return res.status(404).json({ error: 'Invite not found or already used' });
    }

    // Verify user is a family admin
    const family = await Family.findById(invite.familyId);
    if (!family.family_admin.some(adminId => adminId.toString() === userId.toString())) {
      return res.status(403).json({ error: 'Only family admins can revoke invites' });
    }

    await Invite.findOneAndDelete({ token, used: false });

    res.json({ success: true, message: 'Invite revoked' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// LIST: Get all active invites for a family
router.get('/families/:familyId/invites', requireAuth, async (req, res) => {
  try {
    const { familyId } = req.params;
    const userId = req.user._id;

    // Verify user is a family admin
    const family = await Family.findById(familyId);
    if (!family) {
      return res.status(404).json({ error: 'Family not found' });
    }
    
    if (!family.family_admin.some(adminId => adminId.toString() === userId.toString())) {
      return res.status(403).json({ error: 'Only family admins can view invites' });
    }

    const invites = await Invite.find({
      familyId,
      used: false,
      expiresAt: { $gt: new Date() }
    }).select('token createdBy createdAt expiresAt');

    res.json({ invites });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cleanup expired invites (run periodically)
async function cleanupExpiredInvites() {
  try {
    const result = await Invite.deleteMany({
      expiresAt: { $lt: new Date() }
    });
    console.log(`Cleaned up ${result.deletedCount} expired invites`);
  } catch (error) {
    console.error('Cleanup error:', error);
  }
}

// Run cleanup every hour
setInterval(cleanupExpiredInvites, 60 * 60 * 1000);

export default router;