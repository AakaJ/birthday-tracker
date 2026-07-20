import crypto from "crypto";
import Member from "../schemas/members.schema.js";
import AuthCode from "../schemas/authCode.schema.js";
import express from "express";
import "../config/email.auth.js";

const router = express.Router();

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