import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/user.model.js";

passport.use(
  new GoogleStrategy(
    
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // What Google gives you
        const googleId = profile.id;
        const email = profile.emails[0].value;
        const name = profile.displayName;

        // Find user
        let user = await User.findOne({ email });

        // Create if not exists
        if (!user) {
          user = await User.create({
            name,
            email,
            googleId,
            verified: true,          // Google already verified
            authProvider: "google",
          });
        }

        // Passport attaches this to req.user
        done(null, user);

      } catch (error) {
        done(error, null);
      }
    }
  )
);

// Required by passport (even if we don’t use sessions deeply)
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});




 ///api/auth/google/callback