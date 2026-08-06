import express from "express";
import * as controller from "../controllers/settings.controller.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.get("/delete", isAuthenticated, controller.deleteAccount);

export default router;