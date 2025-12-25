import SignUpPage from './pages/signUpPage.jsx'
import LoginPage from './pages/loginPage.jsx'
import OtpVerificationPage from './pages/otpVerificationPage.jsx' 
import HomePage from './pages/homePage.jsx'
import ChatHomePage from './pages/chatPage.jsx'
import ProfilePage from './pages/profilePage.jsx'
import React from 'react'
import {Routes,Route} from 'react-router-dom'
import {Toaster} from 'react-hot-toast'


export default function App() {
 return (
  <div>
      <Routes>
        <Route path='/signup' element={<SignUpPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/' element={<HomePage />} />
        <Route path='/profile' element={<ProfilePage />} /> 
        <Route path='/chats' element={<ChatHomePage />} /> 
        <Route path='/verify-otp' element={<OtpVerificationPage/>} />
      </Routes>
 <Toaster />
  </div>
   
  )
}
