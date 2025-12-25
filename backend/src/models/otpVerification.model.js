import mongoose from "mongoose";

const otpVerificationSchema = new mongoose.Schema({
    userId:String,
    otp:String,
    createdAt:Date,
    expiresAt:Date
},
{timestamps:true}
);
const OtpVerification = mongoose.model('OtpVerification',otpVerificationSchema); 

export default OtpVerification