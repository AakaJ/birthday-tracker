import passport from "passport";
import { Strategy } from "passport-google-oauth20";
import User from "../schemas/user.schema.js";
import dotenv from "dotenv";
import Member from "../schemas/members.schema.js";
dotenv.config({
  quiet: true,
});

passport.serializeUser((user, done) => {
  done(null, { id: user._id, type: user._type });
});

passport.deserializeUser(async ({ id, type }, done) => {
  try {
    const Model = type === "User" ? User : Member;
    const account = await Model.findById(id);
    if (!account) return done(null, false);
    done(null, { ...account.toObject(), _type: type });
  } catch (err) {
    done(err, null);
  }
});

passport.use(
  new Strategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL || "/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await User.findOne({ provider_id: profile.id });

        if (user) {
          return done(null, { ...user.toObject(), _type: "User" });
        }

        const newUser = await User.create({
          provider: profile.provider,
          username: profile.displayName,
          email: profile.emails[0].value,
          avatar: profile.photos[0].value,
          provider_id: profile.id,
        });

        done(null, { ...newUser.toObject(), _type: "User" });
      } catch (err) {
        done(err, null);
      }
    }
  )
);
