import passport from "passport";
import Member from "../schemas/members.schema.js";

passport.serializeUser((member, done) => {
    done(null, member._id);
})

passport.deserializeUser(async (id, done) => {
    try {
        const member = await Member.findById(id);
        done(null, member);
    } catch (err) {
        done(err);
    }
})