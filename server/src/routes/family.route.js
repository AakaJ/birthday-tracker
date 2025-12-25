import express from "express";
import * as controller from "../controllers/family.controller.js";

const router = express.Router();

router.get("/user", controller.getFamily);

router.post("/create", controller.createFamily);

router.delete("/delete/:familyId", controller.deleteFamily);

router.put("/edit/:familyId", controller.editFamily);

router.post("/invite/:familyId", controller.addMember);

export default router;
