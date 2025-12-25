import  {useState,useEffect} from 'react'
import { useAuthStore } from '../useAuthStore.js'
import {Link, useNavigate} from 'react-router-dom'
import {Loader2} from 'lucide-react'
import GoogleButton from 'react-google-button'

export  default function SignUpPage() {
    const [formData,setFormData] = useState({name:'',email:'',password:''});
    const {signup , isSigningUp} = useAuthStore();
    const navigate  = useNavigate()
    const handleSubmit =async(e)=>{
      e.preventDefault();
      const res = await signup(formData);
      if(res && res.data.status === "pending"){
        localStorage.setItem("otpUserId",res.data.user.id);
        localStorage.setItem('otpEmail',res.data.user.email)
        navigate('/verify-otp');
      }
    }

    const handleGoogleSubmit = ()=>{
      window.location.href = 'http://localhost:3000/api/auth/google'
    }
    useEffect(()=>{
      const params = new URLSearchParams(window.location.search);
      const token = params.get('token');
      if(token){
        localStorage.setItem('token',token);
        navigate('/');
      }
    },[]);
  return (  
    <div style={{display:'flex' , justifyContent:'center', alignItems:'center', height:'100vh', flexDirection:'column', }} >

        
        <div style={{border:'1px solid grey' , textAlign:'center',width:'300px',height:'500px' }}>
    <h1 style={{fontFamily:"cursive" ,margin:"30px"}} >Clone</h1>

      <form onSubmit={handleSubmit}>
        <input style={{margin:'10px',padding:"15px" ,fontSize:'15px',fontFamily:"-moz-initial" ,fontWeight:"lighter",height:"1px" }} value={formData.name} type="text" placeholder='Full name' onChange={(e) => setFormData({ ...formData, name: e.target.value })} ></input>




        <br></br>
    
        <input style={{margin:'10px',padding:"15px" ,fontSize:'15px',textAlign:'-moz-initial', fontFamily:"-moz-initial" ,fontWeight:"lighter",height:"1px" }} value={formData.email} type="email" placeholder='email,phone,username' onChange={(e)=>setFormData({...formData , email:e.target.value})} ></input>


         <br></br>
        <input style={{margin:'10px',padding:"15px" ,fontSize:'15px',fontFamily:"-moz-initial" ,fontWeight:"lighter",height:"1px" }} value={formData.password} type="password" placeholder='password'onChange={(e) => setFormData({ ...formData, password: e.target.value })} ></input>
        <br></br>
      


        <p style={{fontWeight: 100}}>Please read term and condition</p>
        
        <button style={{width:"80%",background:"rgba(67, 124, 246, 1)",color:"white",padding:'10px',fontFamily:'math',fontSize:'15px',border:'none'}}  type="submit" disabled={isSigningUp} >
           {isSigningUp ? (
                          <>
                            <Loader2 className="size-5 animate-spin" />
                            Loading...
                          </>
                        ) : (
                          "Sign Up "
                        )} 
        </button>
      </form>
  
      <div style={{display:'flex', justifyContent:'center',alignItems:'center',height:"100px"}}>
                         <GoogleButton onClick={handleGoogleSubmit} />
      </div>
    

    </div>
    <div style={{border:'1px solid grey' , textAlign:'center',width:'300px',marginTop:'10px' }}>
        <p>have an account?<Link  style={{textDecoration:"none",color:"blue"}}  to="/login">Log In</Link> </p>
    </div>
        </div>
      
  )
}


