import mongoose from 'mongoose';


const postSchema = new mongoose.Schema({
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    },
    text:{
        type:String,
        trim:true,
        maxLength:4000,
    },
    image:{
        type:String,
    },
    title:{
        type:String,
    },
    likes:{
       type:mongoose.Schema.Types.ObjectId,
       ref:'User', 
    },
    comment:[
        {
            user:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"User",
                requird:true,
            },
            text:{
                type:String,
                required:true,
            },
            createdAt:{
                type:Date,
                default:Date.now,
            },
        },
    ],

},{
    timestamps:true
});

const Post = mongoose.model('Post',postSchema);

export default Post;