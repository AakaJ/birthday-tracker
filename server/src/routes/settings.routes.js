import express from "express";
import * as controller from "../controllers/settings.controller.js";

const router = express.Router();

router.get("/delete", controller.deleteAccount);

export default router;