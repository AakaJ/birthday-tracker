import express from "express";
import passport from "passport";
import "../config/google.auth.js";
import * as controller from "../controllers/auth.controller.js";

const router = express.Router();

router.get(
  "/",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/callback",
  passport.authenticate("google", { failureRedirect: "/auth/google/failure" }),
  controller.redirect
);

router.get("/logout", controller.logOut);

router.get("/profile", controller.profile);

router.get("/failure", controller.failure);

export default router;
