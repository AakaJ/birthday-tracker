import dotenv from "dotenv";
dotenv.config({
  quiet: true,
})

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

export const logOut = (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failure" });
    }

    req.session.destroy();
    res.redirect(FRONTEND_URL);
  });
};

export const profile = (req, res) => {
    res.json({
      authenticated: true,
      user: req.user,
    });
};

export const failure = (req, res) => {
  res.redirect(`${FRONTEND_URL}/login/failure`);
};

export const redirect = (req, res) => {
  res.redirect(`${FRONTEND_URL}/dashboard`);
};
