import React from 'react'
import Navbar from '../components/navbar.jsx'
import Navbar2 from '../components/navbar2.jsx';
export default function homePage() {
  return (
    <div>
           <Navbar />
      <h1>this is home page</h1>
        
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
        }}
      >
        <Navbar2 />
      </div>
    </div>
  )
}
