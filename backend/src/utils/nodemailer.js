import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host:'smtp.gmail.com',
    port:465,
    secure:true,
    auth:{
        user:process.env.SMTP_USER,
        pass:process.env.SMTP_PASSWORD
    },
});

transporter.verify((error,success)=>{
    if(error){
        console.log('Error with mail server',error);
    }else{
        console.log('server is ready to send');
    }
});

export default transporter;