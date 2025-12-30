import express from 'express';
import * as controller from "../controllers/invites.controller.js";

const router = express.Router();

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
}

router.get('/families/:familyId/invites', requireAuth, controller.generateInvite);

router.get('/invites/:token', controller.inviteDetails);

router.post('/invites/:token/accept', controller.inviteAccept);

router.delete('/invites/:token', requireAuth, controller.revokeInvite);

router.get('/families/:familyId/invites', requireAuth, controller.getFamilyInvites);


export default router;