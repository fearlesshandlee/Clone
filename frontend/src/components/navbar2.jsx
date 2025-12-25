import React from 'react'
import {ArrowUp,Camera} from 'lucide-react'
export default function navbar2() {
  return (
    <div style={{width:'100%',background:'#f0f0f0',height:'60px',display:'flex',justifyContent:'center'}}>
      <input type='text' placeholder='whats in you mind' style={{borderRadius:'10px',width:'60%',marginLeft:'40px',border:'1px solid gray',height:'35px',marginTop:'10px',textAlign:'center',fontFamily:'system-ui',fontSize:'20px',wordSpacing:'5px',letterSpacing:'2px'}}></input>

        <button type='button' style={{borderRadius:"50%" ,padding:'10px',margin:'7px',background:'black',color:'white' ,border:'none',}}><ArrowUp/></button>

        <button type='button' style={{borderRadius:"50%" ,padding:'10px',margin:'7px',background:'black',color:'white' ,border:'none'}}><Camera/></button>
    </div>
  
  )
}
