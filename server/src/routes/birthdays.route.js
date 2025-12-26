import express from "express";
import * as controller from "../controllers/birthdays.controller.js";

const router = express.Router();

router.get("/upcoming", controller.upcomingBirthdays);

router.post("/check", controller.manualCheckBirthdays);

router.get("/range", controller.birthdayRange);

router.get("/family/:familyId", controller.specificFamilyBirthdays)

export default router;