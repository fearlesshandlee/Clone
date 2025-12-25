
import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import {generateToken} from '../utils/generateToken.js';
import {generateOtp} from '../utils/generateOTP.js';
import Message from '../models/chat.model.js';
import cloudinary from '../config/cloudnairy.js';

// signup controller
export const userSignUp =async (req,res) => {
    try {
        const {name , email ,password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:"All fields are required"});
        }

        const user = await User.findOne({email});
        if(user) return res.status(400).json({message:"user already exits"});
        if(password.length<6){
            return res.status(400).json({message:"password must be at least 6 characters"});
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        const newUser = new User({
            name,
            email,
            password:hashedPassword,
            verified:false,

        });
        await newUser.save();
        await generateOtp({_id:newUser._id, email:newUser.email})
        
         return res.status(201).json({
            status:"pending",
            message: "SignUp successfully please verify your email",
            user:{
               email: newUser.email,
                id: newUser._id,
            }
        });


    } catch (error) {   
        console.log("error in the userSignUP controller",error);
        res.status(500).json({message:"internal server error"});
    }
}

// longin controller 

export const userLogin = async (req,res) => {
    try {
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"All fields are required"});
        }
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message:"invalid credentials"});
        const isMatch = await bcrypt.compare(password,user.password);   
        if(!isMatch) return res.status(400).json({message:"invalid credentials"});
        if(!user.verified) return res.status(400).json({message:'user is not verified'})
        const token = generateToken (user._id,res);
        return res.status(200).json({
            message: "User logged in successfully", 
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            token
        });
    } catch (error) {
          console.log("error in the userLogin controller",error);
        res.status(500).json({message:"internal server error"});
    }
}

// longout controller 

export const userLogout = async (req,res) => {
    try {
      res.cookie('jwt','',{maxAge:0})
      res.status(200).json({message:"user logged out successfully"});
    } catch (error) {
        console.log("error in the userlogout controller",error);
        res.status(500).json({message:"internal server error"});
    }
}

export const checkAuth = async (req, res) => {
    try {
        res.status(200).json(req.user);

    } catch (error) {
        console.log("error in the checkauth controller" , error.message);
        res.status(500).json({message:"Internal server error "});
    }
    
};

export const googleSuccess = (req, res) => {
  try {
    const user = req.user; // from Passport

    // Issue your JWT
    const token = generateToken(user._id, res);

    // Redirect or respond
   res.redirect(`http://localhost:5173/?token=${token}`);
  } catch (error) {
    console.log("Google passport error:", error.message);
    res.status(500).json({ message: "Login failed" });
  }
};


export const deleteUser = async(req, res)=>{
    try {
        const userToDeleteId = req.user._id;
        const ans = await User.findByIdAndDelete(userToDeleteId);
        if(!ans){
            return res.status(400).json({message:"user not found"})
        }

        await Message.deleteMany({
             $or: [
                { senderId: userToDeleteId },
                { receiverId: userToDeleteId }
            ]
        })
        res.status(200).json({message:'user has been deleted',ans})
    } catch (error) {
         console.log("error in the delete contrller :", error.message);
    res.status(500).json({ message: "internal serve error " });
    }
}

export const updateUserProfile = async(req,res) =>{
    try {
        const userId = req.user._id;
        const {name , password} = req.body;
        const updateData = {};
        if(name){
            updateData.name = name;
        }
        if(password){
            if(password.length<6){
                return res.status(400).json({
                    message:'password must be at least 6 character',
                });
            }
            const salt = bcrypt.genSalt(10);
        updateData.password = await bcrypt.hash(password,salt);
        }
        

        if(req.file){
            const uplaodResponse = await cloudinary.uploader.upload(
            `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
            {
                folder:'profile_pic'
            }
        )
        updateData.profilePic = uplaodResponse.secure_url;
        }
       

        if(Object.keys(updateData).lenght === 0){
            return res.status(400).json({message:'no field to update'})
        }
        const updatedUser = await User.findByIdAndUpdate(
            userId,
           updateData,
            {
                new:true
            }
        ).select('-password');
        res.status(200).json(updatedUser)

    } catch (error) {
        console.log('error in the updateUserProfile controller:',error.message);
        res.status(500).json({message:'internal server error '})
        
    }
}