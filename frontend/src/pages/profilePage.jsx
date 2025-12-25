import React from 'react'
import Navbar from '../components/navbar.jsx'
export default function profilePage() {
  return (
   <div>
  <Navbar />
  <div className=' w-full h-screen flex items-center justify-center'>

    <div className='bg-white h-150 border w-96 flex flex-col items-center '>
      <div> <h1 style={{fontSize:'30px', fontWeight:'bold',fontFamily:'-apple-system',border:'none'}}>profile</h1></div>
      <div className='h-6'></div>
       <img
       src={'/avatar.webp'}
       alt='profile pic '
       className='rounded-full  w-40 h-40  border-3'
       />
    </div>
  </div>
</div>
  )
}
