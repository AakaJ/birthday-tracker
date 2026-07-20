import crypto from "crypto";
import Member from "../schemas/members.schema.js";
import AuthCode from "../schemas/authCode.schema.js";
import express from "express";
import "../config/email.auth.js";
import rateLimit from "express-rate-limit";
import User from "../schemas/user.schema.js";
import Family from "../schemas/family.schema.js";
import { sendMail } from "../lib/mail.js";

const router = express.Router();
const requestLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });

router.post("/request", requestLimiter, async (req, res) => {
    const { email } = req.body;

    const member = await Member.findOne({ email: email?.toLowerCase() });

    if (!member) {
        return res.json({ ok: true });
    }

    const family = await Family.findById(member.familyId).populate("family_admin", "username email");
    if (!family) {
        return res.json({ ok: true });
    }

    const admin = await User.findById(family.family_admin);
    if (!admin) {
        return res.json({ ok: true });
    }

    const code = crypto.randomInt(100000, 999999).toString();
    const codeHash = crypto.createHash("sha256").update(code).digest("hex");

    await AuthCode.create({
        memberId: member._id,
        codeHash,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    await sendMail({
        to: admin.email,
        subject: `Login code for ${member.name}`,
        text: `${member.name} is trying to log in. Their code ${code}\nExpires in 10 minutes.`,
    })
})

router.post("/verify", async (req, res, next) => {
    const { email, code } = req.body;

    const member = await Member.findOne({ email: email?.toLowerCase() });
    if (!member) return res.status(400).json({ error: "Invalid" });

    const codeHash = crypto.createHash("sha256").update(code).digest("hex");

    const authCode = await AuthCode.findOne({
        memberId: member._id,
        codeHash,
        used: false,
        expiresAt: { $gt: new Date() },
    }).sort({ createdAt: -1 });

    if (!authCode) {
        return res.status(400).json({ error: "Invalid or expired code" });
    }

    authCode.used = true;
    await authCode.save();

    req.login(member, (er) => {
        if (err) return next(err);
        res.json({ ok: true, name: member.name, email: member.email });
    })
})

router.post("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        req.session.destroy(() => {
            res.clearCookie("connect.sid");
            res.json({ ok: true });
        })
    })
})

export default router;