import express from 'express';
import * as controller from "../controllers/invites.controller.js";
import { isAuthenticated } from '../middleware/auth.js';

const router = express.Router();

router.get('/families/:familyId/invites', isAuthenticated, controller.generateInvite);

router.get('/invites/:token', controller.inviteDetails);

router.post('/invites/:token/accept', controller.inviteAccept);

router.delete('/invites/:token', isAuthenticated, controller.revokeInvite);

router.get('/families/:familyId/invites', isAuthenticated, controller.getFamilyInvites);


export default router;