export const logOut = (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failure" });
    }

    req.session.destroy();
    res.json({
      message: "Successfully logged out",
    });
  });
};

export const profile = (req, res) => {
  if (req.isAuthenticated()) {
    res.json({
      authenticated: true,
      user: req.user,
    });
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
};

export const failure = (req, res) => {
  res.status(500).json({
    message: "Login failure",
  });
};

export const redirect = (req, res) => {
  res.redirect("/auth/google/profile");
};
