import {create} from 'zustand';
import {axiosInstance} from './api/axios.js'
import {toast} from 'react-hot-toast';

const base_url = 'http://localhost:3000/api';
export const  useAuthStore = create((set,get)=>({
    authUser: JSON.parse(localStorage.getItem("authUser"))|| null,
    isSigningUp:false,
    isLoggingIn:false,
    loggingOut:false,
    isVerifyingOtp:false,
    isResendingOtp:false,
    isUpdatingUserProfile:false,

    signup: async(data)=>{
        set({isSigningUp:true});
        try {
            const res = await axiosInstance.post('/auth/signup',data);
            toast.success("Otp sent successfully")
            return res;
        } catch (error) {
            toast.error(error.response.data.message);
            return false;
        }finally{
            set({isSigningUp: false});
        }
    },
    login:async(data)=>{
        set({isLoggingIn : true});
        try {
            const res = await axiosInstance.post('/auth/login',data);
            set({authUser:res.data.user});
            localStorage.setItem("authUser",JSON.stringify(res.data.user));
            toast.success('logged in successFully');
            return true;
        } catch (error) {
             const message =
      error?.response?.data?.message || error.message || "Login failed";
    toast.error(message);
        }finally{
            set({isLoggingIn:false});
        }
    },
    logout:async()=>{
        set({LoggingOut:true});
       try {
        await axiosInstance.post('/auth/logout');
        set({authUser:null});
        localStorage.removeItem("authUser");
        toast.success("logged out successfully");
        return true;
       } catch (error) {
        localStorage.removeItem("authUser");
        set({authUser:null});
        const message =
        error?.response?.data?.message || error.message || "Logout failed";
      toast.error(message);
       }
    },
    verifyOtp:async(data) =>{
       set({isVarifingOtp:true})
       try {
        const res = await axiosInstance.post('/auth/verify-otp',data);
        toast.success('otp verified');
        return res;
       } catch (error) {
        toast.error('invalid otp');
       }finally{
        set({isVarifingOtp:false});
       }
    },
    resendOtp:async(data)=>{
       
        set({isResendingOtp:true});
       try {
    const promise = axiosInstance.post("/auth/resend-otp", data);

    toast.promise(promise, {
      loading: "Sending OTP...",
      success: "OTP resent successfully!",
      error: "Could not resend OTP",
    });

    const res = await promise;
    return res;

  } catch (error) {
          
            return null;
        }finally{
            set({isResendingOtp:false})
        }
    },
    updateUserProfile:async(data)=>{
       set({isUpdatingUserProfile:true})
       try {
        axiosInstance.put('/update-profile',data);
        toast.success('updated profile success fullyy')
        return true;

       } catch (error) {
        toast.error("cannot update profile ")
        return false;
       }finally{
        set({isUpdatingUserProfile:false})
       }
    }
}));




