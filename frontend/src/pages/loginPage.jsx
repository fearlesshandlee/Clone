import {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {useAuthStore} from '../useAuthStore.js'
import {useNavigate} from 'react-router-dom'
import { Loader2 } from 'lucide-react';
import GoogleButton from 'react-google-button'
export default function loginPage() {
    const [formData , setFromData] = useState({email:'',password:''});
    const {login , isLoggingIn} = useAuthStore();

    const navigate = useNavigate();
    const handleSubmit = async(e) =>{
        e.preventDefault();
        const isLoggedIn = await login(formData);
        if(isLoggedIn) {navigate('/');}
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
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height:'100vh', flexDirection: 'column', }} >


            <div style={{ border: '1px solid grey', textAlign: 'center', width: '300px', height: '450px' }}>
                <h1 style={{ fontFamily: "cursive", margin: "30px" }} >Clone</h1>

                <form onSubmit = {handleSubmit}>
                  

                    <br></br>

                    <input style={{ margin: '10px', padding: "15px", fontSize: '15px', textAlign: '-moz-initial', fontFamily: "-moz-initial", fontWeight: "lighter", height: "1px" }} value ={formData.email} type="email" placeholder='email,phone,username' onChange={(e)=>setFromData({...formData, email:e.target.value})} ></input>


                    <br></br>

                    <input style={{ margin: '10px', padding: "15px", fontSize: '15px', fontFamily: "-moz-initial", fontWeight: "lighter", height: "1px" }} value={formData.password} type="password" placeholder='password' onChange={(e)=> setFromData({...formData  , password:e.target.value})}></input>
                    <br></br>


                    <p style={{ fontWeight: 100 }}>Please read term and condition</p>

                    <button style={{width:"80%",background:"rgba(67, 124, 246, 1)",color:"white",padding:'10px',fontFamily:'math',fontSize:'15px',border:'none'}}  type ='submit' disabled={isLoggingIn} > 
                         {isLoggingIn ? (
                <>
                  <Loader2 className="size-5 animate-spin" />
                  Loading...
                </>
              ) : (
                "Log In "
              )} </button>
                </form>
               <div style={{display:'flex', justifyContent:'center',alignItems:'center',height:"100px"}}>
                         <GoogleButton onClick={handleGoogleSubmit} />
      </div>
                

            </div>
            <div style={{ border: '1px solid grey', textAlign: 'center', width: '300px', marginTop: '10px' }}>
                <p>Don't have an account?<br></br><Link style={{textDecoration:"none",color:"blue"}} to="/signup">Sign Up</Link> </p>
            </div>
        </div>

    )
}
