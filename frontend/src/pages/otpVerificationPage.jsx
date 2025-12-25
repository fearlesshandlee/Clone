import { useState } from 'react'
import {Loader2} from 'lucide-react'
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../useAuthStore.js';
export default function OtpVerificationPage() {
    const[otp,setOtp] = useState('');
    const navigate = useNavigate();
    const {verifyOtp , resendOtp} = useAuthStore();
    const userId = localStorage.getItem('otpUserId');
    const email = localStorage.getItem('otpEmail')
    if(!userId || !email) navigate('/signup')
    const handleSubmit = async (e) => {
       e.preventDefault();

       const res = await verifyOtp({otp , userId});
       if(res.data.token){
        localStorage.removeItem('otpUserId');
        localStorage.removeItem('otpEmail');
        navigate('/')
       }
    }

    const handleResend = async (e) => {
        e.preventDefault();
      const res = await resendOtp({userId , email});
       if (res) {
    setOtp(""); // optional UX improvement
  }
    }
  return (
    <div style={{display:'flex' , justifyContent:'center', alignItems:'center', height:'100vh', flexDirection:'column', }} >

        
        <div style={{border:'1px solid grey' , textAlign:'center',width:'300px',height:'400px' }}>
    <h1 style={{fontFamily:"cursive" ,margin:"30px"}} >Clone</h1>
    <p>otp verification </p>
      <form onSubmit={handleSubmit} >
        <input style={{margin:'10px',padding:"15px" ,fontSize:'15px',fontFamily:"-moz-initial" ,fontWeight:"lighter",height:"1px" }}  type="text" maxLength={6} placeholder='Enter Otp' value={otp} onChange={(e)=>setOtp(e.target.value)} ></input>




        <br></br>
        <br></br>
        <br></br>

        
        <button style={{width:"60%",background:"#5757f1ff",color:"white",padding:'10px',fontFamily:'math',fontSize:'15px',margin:'10px'}}  type="submit"  >
         submit 
        </button>

        <br></br>

    
      </form>

        <button type="button" style={{width:"60%",background:"#c9c9daff",color:"gray",padding:'10px',fontFamily:'math',fontSize:'15px'}} onClick={handleResend} >
         Resend Otp
        </button>

    </div>
        </div>
  )
}
