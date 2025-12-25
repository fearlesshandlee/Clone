import jwt from 'jsonwebtoken';
import User from '../models/user.model.js'

export const protectRoute = async (req,res,next) => {
    try {
       const token = req.headers.authorization?.split(" ")[1];


        if(!token){
            return res.status(401).json({message:"unauthorized no token provided"});

        }

        const decoded = jwt.verify(token , process.env.JWT_SECRET);

        if(!decoded){
            return res.status(401).json({messsage:"unauthorized- invalied  token"});

        }

        const user = await User.findById(decoded.id).select("-password");

        if(!user){
            return res.status(404).json({message:" user not found"});

        }

        req.user = user
        next()
    } catch (error) {
        console.log("error in protrected route", error.message);
        res.status(400).json({message:'internal server error'})
        
    }
    
}