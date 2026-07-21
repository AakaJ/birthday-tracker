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
import EmailRouter from "./routes/emailAuth.route.js";
dotenv.config({
  quiet: true,
});

const corsOptions = {
  origin: ["http://localhost:5173", process.env.FRONTEND_URL],
  credentials: true,
};
const app = express();
const PORT = process.env.PORT || 8080;

const isProd = process.env.PRODUCTION === true;

app.use(express.json());
app.use(cors(corsOptions));
app.set("trust proxy", 1);
app.use(
  session({
    resave: false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SECRET,
    cookie: {
      secure: isProd,
      httpOnly: true,
      sameSite: isProd ? "none" : "lax",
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
app.use("/email", EmailRouter);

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
