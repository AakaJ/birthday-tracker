import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import googleAuth from "./routes/auth.route.js";
import session from "express-session";
import familyRouter from "./routes/family.route.js";
import passport from "passport";
import birthdayRouter from "./routes/birthdays.route.js";
import InviteRouter from "./routes/invites.route.js";
import SettingsRouter from "./routes/settings.routes.js";
dotenv.config({
  quiet: true,
});

const corsOptions = {
  origin: ["http://localhost:5173", process.env.FRONTEND_URL],
  credentials: true,
};
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cors(corsOptions));
app.set("trust proxy", 1);
app.use(
  session({
    resave: false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SECRET,
    cookie: {
      secure: process.env.NODE_ENV === "production" ? true : false,
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());

app.use("/auth/google", googleAuth);
app.use("/family", familyRouter);
app.use("/birthdays", birthdayRouter);
app.use("/api", InviteRouter);
app.use("/settings", SettingsRouter);

app.get("/health", (req, res) => {
  res.status(200).send("OK");
})

mongoose
  .connect(process.env.MONGODB_CONNECTION_URI)
  .then(() => {
    console.log("Successfully connected to database");
    app.listen(PORT, () => {
      console.log(`Listening on ${PORT}`);
    });
  })
  .catch(() => {
    throw new Error("Failed connecting to database");
  });
