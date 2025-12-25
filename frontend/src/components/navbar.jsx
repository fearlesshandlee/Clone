import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore} from '../useAuthStore.js'
export default function navbar() {
    const navigate = useNavigate();
    const {logout , isLoggingOut} = useAuthStore(); 
    const Logout =async(event)=>{
        event.preventDefault();
        const isLoggedOut = await logout();
        if(isLoggedOut) {navigate('/login');}
    }
  return (
   <div style={{ 
      width: '100%', 
     
      height: '50px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',   // spreads items evenly
      fontFamily: 'sans-serif',
      backgroundColor: '#f0f0f0',
    }}>
      <spna  style={{cursor:'pointer'}} onClick={()=> navigate('/')} >Home</spna>
      <spna style={{cursor:'pointer'}}>explore</spna>
      <spna style={{cursor:'pointer'}}>search</spna>
      <spna style={{cursor:'pointer'}} onClick={()=> navigate('/profile')} >profile</spna>
      <spna style={{cursor:'pointer'}} onClick={()=> navigate('/chats')} >chats</spna>
      <button style={{background:'red', borderRadius:'5px', border:'none', color:'white', padding:'5px', fontSize:'15px', fontWeight:'bold' }} onClick={Logout}>Log out </button>
    
   </div>
  )
}
