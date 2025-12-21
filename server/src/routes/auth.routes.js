import express from "express";
import passport from "passport";
import "../config/google.auth.js";

const router = express.Router();

router.use(passport.initialize());
router.use(passport.session());

router.get("/", 
    passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get("/callback",
    passport.authenticate("google", { failureRedirect: "/auth/google/failure" }),
    (req, res) => {
        res.redirect("/auth/google/profile");
    }
)

router.get("/logout", (req, res) => {
    req.logout((err) => {
        if(err) {
            return res.status(500).json({ message: "Logout failure" });
        }

        req.session.destroy();
        res.json({
            message: "Successfully logged out"
        })
    })
})

router.get("/profile", (req, res) => {
    if(req.isAuthenticated()){
        res.json({
            authenticated: true,
            user: req.user,
        })
    } else {
        res.status(401).json({ message: "Unauthorized" });
    }
})

router.get("/failure", (req, res) => {
    res.status(500).json({
        message: "Login failure",
    })
})

export default router;