import express from "express";
import passport from "passport";
import "../config/google.auth.js";
import * as controller from "../controllers/auth.controller.js";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import User from "../schemas/user.schema.js";
import { isAuthenticated } from "../middleware/auth.js";

const googleClient = new OAuth2Client();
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

router.post("/mobile", async (req, res, next) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({
        error: "Missing Google ID token",
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: [
        process.env.ANDROID_GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_ID,
        process.env.IOS_GOOGLE_CLIENT_ID,
      ],
    });

    const payload = ticket.getPayload();

    if (!payload) {
      return res.status(401).json({
        error: "Invalid Google token",
      });
    }

    const googleId = payload.sub;
    const email = payload.email;
    const name = payload.name;
    const avatar = payload.picture;

    let user = await User.findOne({
      provider_id: googleId,
    });

    if (!user) {
      await User.create({
        provider_id: googleId,
        username: name,
        email,
        avatar: picture
      });
    }

    const token = jwt.sign(
      {
        sub: user._id.toString(),
        type: "User",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return res.json({
      ok: true,
      token,
      user: {
        id: user._id,
        name: user.username,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (err) {
    next(err);
  }
})

router.get("/logout", controller.logOut);

router.get("/profile", isAuthenticated, controller.profile);

router.get("/failure", controller.failure);

export default router;
