import Message from '../models/chat.model.js';
import User from '../models/user.model.js'
export const getUsersForSidebar = async(req,res) =>{
    try {
        const loggedInUser = req.user._id;
        const filteredUser = await User.find({id:{$ne:loggedInUser}}).select('-password');
        return res.status(200).json({filteredUser})
    } catch (error) {
        console.log('error in the getUsersForSidebar controller',error);
        return res.status(500).json({message:'internal server error'})
        
    }
}
export const getMessages = async(req,res) =>{
    try {
        const userToChatId = req.params.id;
        const myId = req.user._id;
        const message =  await Message.find({
            $or:[
                {senderId:myId , reciverId:userToChatId},
                {senderId:userToChatId , reciverId:myId}
            ],
        }).sort({createdAt:1});
        res.status(200).json(message);
    } catch (error) {
        console.log('error in the getMessage controller',error);
        return res.status(500).json({message:'internal server error'})
        
    }
}
export const sendMessage = async(req,res) =>{
    try {
        const reciverId = req.params.id;
        const senderId = req.user._id;
        const text = req.body;

        const message = await Message.create({
        senderId,
        reciverId,
        text,
        status:'sent',
            
        })

        res.status(200).json({message:'message created successfullyy',message})
    } catch (error) {
        console.log('error in the sendMessage controller',error);
        return res.status(500).json({message:'internal server error'})
        
    }
}
export const messageStatus = async(req,res) =>{
    try {
        const reciverId = req.params.id;
        const senderId = req.user._id;
        // .updateMany({filter},{update},{options})
        // .updateMany is the DB function which find all the information with that filter and upadate with new inforamtion 
        await Message.updateMany(
            {
                reciverId:reciverId,
                senderId:senderId,
                status:'sent',
            },
            {
                $set:{status:'seen'}
            }
        )
        res.status(200).json({message:'message Status updated'});
    } catch (error) {
        console.log('error in the messageStatus controller',error);
        return res.status(500).json({message:'internal server error'})
        
    }
}

     