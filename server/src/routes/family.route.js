import express from "express";
import * as controller from "../controllers/family.controller.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

router.get("/user", isAuthenticated, controller.getFamily);

router.post("/create", isAuthenticated, controller.createFamily);

router.delete("/delete/:familyId", isAuthenticated, controller.deleteFamily);

router.put("/edit/:familyId", isAuthenticated, controller.editFamily);

router.post("/admin/create/:familyId", isAuthenticated, controller.adminAddMember);

router.delete("/remove/member/:memberId", isAuthenticated, controller.removeMember);

router.post("/create/sub-family", isAuthenticated, controller.createSubFamily);

router.get("/sub-families", isAuthenticated, controller.fetchSubFamilies);

export default router;
