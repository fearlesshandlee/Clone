import express from 'express';
import { userSignUp, userLogin, userLogout, checkAuth, deleteUser,updateUserProfile } from '../controllers/userauth.controller.js';
import {resendOtp, verifyOtp} from '../controllers/otp.controller.js';
import {protectRoute} from '../middleware/auth.middleware.js'
import passport from "passport";
import { googleSuccess } from "../controllers/userauth.controller.js";
import upload from '../config/multer.js';


const router = express.Router();
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    session: true,
  }),
  googleSuccess
);
router.post('/signup',userSignUp);
router.post('/login',userLogin);
router.post('/logout',userLogout);
router.post('/verify-otp',verifyOtp)
router.post('/resend-otp',resendOtp)

router.get('/check-auth',protectRoute,checkAuth);
router.delete('/:id',deleteUser)
router.put('/update-profile',protectRoute,upload.single('profilePic'), updateUserProfile)
export default router;