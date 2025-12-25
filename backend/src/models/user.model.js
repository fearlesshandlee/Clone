import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, required:function(){
        return this.authProvider ==="local";
    }},
    verified:{type:Boolean, default:false},
    profilePic:{type:String},

},
{timestamps:true}
);
const User = mongoose.model('User',userSchema);

export default User;   
