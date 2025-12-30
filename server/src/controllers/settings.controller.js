import User from "../schemas/user.schema.js";
import dotenv from "dotenv";
import Family from "../schemas/family.schema.js";
dotenv.config({
  quiet: true,
});

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

export const deleteAccount = async (req, res) => {
  try {
    if (req.isAuthenticated()) {
      await User.findByIdAndDelete(req.user._id);
      await Family.findByIdAndDelete(req.user.family_id);
      req.logout((err) => {
        if (err) {
          return res.status(500).json({ message: "Failed to log user out" });
        }
        req.session.destroy();
        res.redirect(FRONTEND_URL);
      });
    } else {
      res.status(401).json({ message: "Unauthorized" });
    }
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
