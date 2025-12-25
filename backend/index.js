import express from "express";
import {app ,server} from './src/utils/socket.js'
import {connectDB} from './src/utils/db.js';
import dotenv from 'dotenv';
import userAuth from './src/routes/userauth.routes.js';
import cors from 'cors';
import messageRoutes from './src/routes/message.routes.js'
import session from "express-session";
import passport from "passport";

const port = process.env.PORT || 3000;

dotenv.config();
import "./src/config/passport.js"; 
import cookieParser from "cookie-parser";
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true,
}
  
))
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    session({
        secret:'passport-secret',
        resave:false,
        saveUninitialized:false,
    })
);
app.use(passport.initialize());
app.use(passport.session());



app.use('/api/auth/',userAuth)
app.use('/api/messages',messageRoutes)

server.listen(port,()=>{
    console.log(`server started at port ${port}`);
    connectDB();
    
})