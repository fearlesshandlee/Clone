import OtpVerification from "../models/otpVerification.model.js"
import bcrypt from 'bcrypt';
import transporter from "./nodemailer.js";
export const generateOtp = async({_id, email}) =>{
    try {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const mailOptions ={
            from:process.env.SMTP_USER,
            to:email,
            subject:"verify your email",
            html:`<p>Your OTP for email verification is <b>${otp}</b>. It is valid for 10 minutes.</p>`
        }
        const salt = await bcrypt.genSalt(10);
        const hashedOtp = await bcrypt.hash(otp,salt);
        const newOtpverify = await new OtpVerification({
            userId:_id,
            otp:hashedOtp,
            createdAt:Date.now(),
            expiresAt:Date.now()+10*60*1000 // 10minutes
        })
        await newOtpverify.save();
        await transporter.sendMail(mailOptions);
    } catch (error) {
         console.error("Generate OTP error:", error);
    }
}