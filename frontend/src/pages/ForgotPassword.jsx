import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";


const ForgotPassword = () => {
  const navigate =useNavigate()
const [step , setStep] = useState(1)
const [inputClicked , setInputClicked] = useState({
    email:false,
    otp:false,
    newPassword:false,
    confirmNewpassword:false
})
const [email , setEmail] = useState("")
const [otp , setOtp] = useState("")
const [mynewPassword , setNewPassword] = useState("")
const [confirmPassword , setConfirmPassword] = useState("")
const [loading , setLoading]=useState(false)

const [error , setError] = useState("")


const handleStep1 = async()=>{
    setError("")
    setLoading(true)
    try{
        const result = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/sendOtp` , {
            email
        } , {
            withCredentials:true
        })

        console.log(result.data)
        setStep(2)
        setLoading(false)
    }
    catch(err){
        setLoading(false)
        console.log(err.message)
         setError(err?.response?.data?.message)
    }
}

const handleStep2 = async()=>{
    setError("")
    setLoading(true)
    try{
        const result = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/verifyOtp` , {
            email , otp
        } , {
            withCredentials:true
        })
        setStep(3)
        console.log(result.data)
        setLoading(false)
    }
    catch(err){
        setLoading(false)
        console.log(err.message)
         setError(err?.response?.data?.message)
    }
}
const handleStep3 = async()=>{
    setError("")
    setLoading(true)
    try{
        if(mynewPassword !==confirmPassword){
            return console.log("password not matched")
        }
        const result = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/resetPassword` , {
            email , password:mynewPassword
        } , {
            withCredentials:true
        })

        console.log(result.data)
        setLoading(false)
        navigate("/signin")
        
    }
    catch(err){
        setLoading(false)
        console.log(err.message)
         setError(err?.response?.data?.message)
    }
}

  return (
    <div className="w-full h-screen bg-gradient-to-br from-black via-[#080d1a] to-[#101b35] flex flex-col justify-center items-center">

       

       {step==1 && <div className="w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23]">
         <h3 className=" text-[30px] font-semibold text-black">Forgot Password</h3>

         <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[15px] border-2 border-black"
            onClick={() => {
              setInputClicked({ ...inputClicked, email: true });
            }}
          >
            <label
              htmlFor="email"
              className={`text-gray-700 left-[20px] p-[5px] absolute bg-white text-[15px] ${inputClicked.email ? "top-[-15px]" : ""}`}
            >
              Enter your email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="w-full h-full rounded-2xl px-[20px] outline-none border-0"
              required
            />
          </div>
          
          <button className="p-4 bg-black  text-white rounded-2xl w-[90%] mt-3 hover:bg-blue-900 " onClick={()=>{
            handleStep1()
          
          }}  disabled={loading}> 
            {loading? <ClipLoader size={30} color="white"/>: "Send Otp"}
          </button>
           <p className="mt-3 text-pink-700 ">{error}</p>
        </div>}


        {
            step==2 &&  <div className="w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23]">
         <h3 className=" text-[30px] font-semibold text-black">Forgot Password</h3>

         <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[15px] border-2 border-black"
            onClick={() => {
              setInputClicked({ ...inputClicked, otp: true });
            }}
          >
            <label
              htmlFor="otp"
              className={`text-gray-700 left-[20px] p-[5px] absolute bg-white text-[15px] ${inputClicked.email ? "top-[-15px]" : ""}`}
            >
              Enter your OTP
            </label>
            <input
              type="text"
              id="otp"
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value);
              }}
              className="w-full h-full rounded-2xl px-[20px] outline-none border-0"
              required
            />
          </div>
          
          <button className="p-4 bg-black  text-white rounded-2xl w-[90%] mt-3 hover:bg-blue-900 " onClick={()=>{
            handleStep2()
            
          }}  disabled={loading}> 
            {loading? <ClipLoader size={30} color="white"/>: "Submit Otp"}
          </button>
           <p className="mt-3 text-pink-700 ">{error}</p>
        </div>
        }
        {
            step==3 &&  <div className="w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23]">
         <h3 className=" text-[30px] font-semibold text-black">Reset Password</h3>

         <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[15px] border-2 border-black"
            onClick={() => {
              setInputClicked({ ...inputClicked, newPassword: true });
            }}
          >
            <label
              htmlFor="new-password"
              className={`text-gray-700 left-[20px] p-[5px] absolute bg-white text-[15px] ${inputClicked.newPassword ? "top-[-15px]" : ""}`}
            >
              Enter your New Password
            </label>
            <input
              type="text"
              id="new-password"
              value={mynewPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
              }}
              className="w-full h-full rounded-2xl px-[20px] outline-none border-0"
              required
            />
          </div>
         <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[15px] border-2 border-black"
            onClick={() => {
              setInputClicked({ ...inputClicked, confirmNewpassword: true });
            }}
          >
            <label
              htmlFor="confirm-password"
              className={`text-gray-700 left-[20px] p-[5px] absolute bg-white text-[15px] ${inputClicked.confirmNewpassword ? "top-[-15px]" : ""}`}
            >
              Confirm New Password
            </label>
            <input
              type="text"
              id="confirm-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
              }}
              className="w-full h-full rounded-2xl px-[20px] outline-none border-0"
              required
            />
          </div>
          
          <button className="p-4 bg-black  text-white rounded-2xl w-[90%] mt-3 hover:bg-blue-900 " onClick={()=>{
            handleStep3()
          }} disabled={loading}> 
            {loading? <ClipLoader size={30} color="white"/>: "Submit Password"}
          </button>
           <p className="mt-3 text-pink-700 ">{error}</p>
        </div>
        }



     
    </div>
  );
};

export default ForgotPassword;
