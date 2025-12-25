import React from 'react'
import Navbar from '../components/navbar.jsx'
import ChatBox from '../components/chatBox.jsx'
import UserSideBar from '../components/userSideBar.jsx'
export default function chatHomePage() {
  return (
    <div style={{height:"100vh", display:'flex',flexDirection:'column'}}>
       <Navbar/>

       <div style={{display:'flex',flex:1}}>
          <div 
          style={{width:'25%',borderRight:'1px solid black'}}
          ><UserSideBar/></div>

          <div style={{width:"75%"}}><ChatBox/></div>
  
    
       </div>
     
    
   
    
    </div>
  )
}
