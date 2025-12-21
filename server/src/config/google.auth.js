import passport from "passport";
import { Strategy } from "passport-google-oauth20";
import User from "../schemas/user.schema.js";
import dotenv from "dotenv";
dotenv.config({
    quiet: true
})

passport.serializeUser((user, done) => {
    done(null, user._id);
})

passport.deserializeUser(async (id, done) => {
    try{
        const u = await User.findById(id);
        done(null, u);
    } catch (err) {
        done(err, null);
    }
});

passport.use(new Strategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: "/auth/google/callback",
    },
        async (accessToken, refreshToken, profile, done) => {
            try{
                const user = await User.findOne({ provider_id: profile.id });
            
                if(user) {
                    return done(null, user);
                }

                const newUser = await User.create({
                    provider: profile.provider,
                    username: profile.displayName,
                    email: profile.emails[0].value,
                    avatar: profile.photos[0].value,
                    provider_id: profile.id
                })

                done(null, newUser);
            } catch (err) {
                done(err, null);
            }
        }
    )
)