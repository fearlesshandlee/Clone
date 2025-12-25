import OtpVerification from "../models/otpVerification.model.js";
import bcrypt from 'bcrypt';
import User from '../models/user.model.js'
import { generateToken } from "../utils/generateToken.js";
import {generateOtp} from '../utils/generateOTP.js'

export const verifyOtp = async(req,res)=>{
    try {
        const {userId , otp}  = req.body;

        if(!userId || !otp){
            return res.status(400).json({messgage:'all feilds are required'});
        }
        const otpVerificationRecord = await OtpVerification.findOne({userId});
        if(!otpVerificationRecord){
            return res.status(400).json({message:"account record doesn't exist or has been verified already"});
        }

        const {expiresAt} = otpVerificationRecord;
        if(expiresAt < Date.now()){
            await OtpVerification.deleteMany({userId});
            return res.status(400).json({message:"code has expired"})
        }
        const isValidOtp = await bcrypt.compare(otp,otpVerificationRecord.otp );
        if(!isValidOtp){
            return res.status(400).json({message:'invalid otp'})
        }

        const user = await User.findByIdAndUpdate(userId,
            {verified:true},
        {new:true},)

        await OtpVerification.deleteMany({userId});

        const token = generateToken(user._id, res);
        return res.status(200).json({
            message:"account verified successfully",
            user:{
                _id:user._id,
                name:user.name, 
                email:user.email,
            },
            token,
        })
        
    } catch (error) {
        console.log("error in the optContoller: ",error);
        res.status(500).json({message:"internal server error"});
        
    }
}


export const resendOtp = async(req, res)=>{
    try {
        const {userId,email} = req.body;
        if(!userId || !email){
            return res.status(400).json({
                message:"all fields are required"
            })
        }

        await OtpVerification.deleteMany({userId});
        await generateOtp({_id:userId, email});
        return res.status(200).json({message:"otp resent successfully"});

        
    } catch (error) {
        console.log("error in the resendOtp contrller:",error);
        return res.status(500).json({message:"internal server error"});
        
    }
}