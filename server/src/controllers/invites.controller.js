import Family from '../schemas/family.schema.js';
import Invite from '../schemas/invite.schema.js';
import crypto from 'crypto';
import dotenv from "dotenv";
import Member from '../schemas/members.schema.js';
dotenv.config({
    quiet: true
})

const FRONTEND_URL = process.env.FRONTEND_URL;

function generateInviteToken() {
  return crypto.randomBytes(32).toString('hex');
}

export const generateInvite = async (req, res) => {
  try {
    const { familyId } = req.params;
    const expiresInHours = 24;
    const userId = req.user._id; // Get from authenticated user

    // Verify family exists
    const family = await Family.findById(familyId);
    if (!family) {
      return res.status(404).json({ error: 'Family not found' });
    }

    // Verify user is a family admin
    if (!family.family_admin.equals(req.user._id)) {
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
}

export const inviteDetails = async (req, res) => {
  try {
    const { token } = req.params;

    const invite = await Invite.findOne({ token }).populate('familyId', 'family_name');

    if (!invite) {
      return res.status(200).json({ error: 'Invite not found' });
    }

    if (invite.used) {
      return res.status(200).json({ error: 'Invite has already been used. Ask the family admin for a new code' });
    }

    if (new Date() > invite.expiresAt) {
      return res.status(200).json({ error: 'Invite has expired' });
    }

    res.json({
      familyName: invite.familyId.family_name,
      familyId: invite.familyId._id,
      expiresAt: invite.expiresAt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const inviteAccept = async (req, res) => {
  try {
    const { token } = req.params;
    const { name, email, birthday, subFamilyId, bio } = req.body;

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
        return res.status(200).json({ error: 'Invite not found' });
      }
      if (checkInvite.used) {
        return res.status(200).json({ error: 'Invite has already been used' });
      }
      if (new Date() > checkInvite.expiresAt) {
        return res.status(200).json({ error: 'Invite has expired' });
      }
    }

    // Add user to family members array
    const family = await Family.findById(invite.familyId._id);

    console.log("Passed family check");

    if (subFamilyId) {
      const member = await Member.create({
      username: name,
      email,
      birthday,
      family_id: subFamilyId,
      bio
    })

    await family.members.push(member._id);
    console.log("Created user with sub family")
    } else {
      const member = await Member.create({
        username: name,
        email,
        birthday,
        family_id: family._id,
        bio
      })

      await family.members.push(member._id);
      console.log("Created user without sub family")
    }

    family.save();

    res.json({
      success: true,
      familyId: invite.familyId._id,
      familyName: invite.familyId.family_name,
      message: 'Successfully joined family'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const revokeInvite = async (req, res) => {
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
    if (!family.family_admin.equals(req.user._id)) {
      return res.status(403).json({ error: 'Only family admins can revoke invites' });
    }

    await Invite.findOneAndDelete({ token, used: false });

    res.json({ success: true, message: 'Invite revoked' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const getFamilyInvites = async (req, res) => {
  try {
    const { familyId } = req.params;
    const userId = req.user._id;

    // Verify user is a family admin
    const family = await Family.findById(familyId);
    if (!family) {
      return res.status(404).json({ error: 'Family not found' });
    }
    
    if (!family.family_admin.equals(req.user._id)) {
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
}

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