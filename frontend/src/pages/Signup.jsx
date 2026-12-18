import { useState } from "react";
import logo from "../assets/vybelogo.png";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import lilvybe from "../assets/vybe.png"
import {ClipLoader} from "react-spinners"
import axios from "axios"
import { useDispatch } from "react-redux";
import { setUserdata } from "../redux/userSlice";
const Signup = () => {
  const [inputClicked, setInputClicked] = useState({
    name: false,
    userName: false,
    email: false,
    password: false,
  });

  const [showPassword, setShowPassword] = useState(false);
const [error , setError] = useState("")
  const [name, setName] = useState("");
  const [userName, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading , setLoading] = useState(false)
const  navigate = useNavigate()
const dispatch = useDispatch()



  const sendData = async()=>{
    setLoading(true)
    setError("")
    try{
    const user = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/signup` ,{
      name,
      userName,
      email,
      password
    } , {
      withCredentials:true
    })

    dispatch(setUserdata(user.data))

    setLoading(false);
    console.log(`user created successfully ${user.data}`)
    navigate("/home")
    }
catch (err) {
    console.log("Error:", err.response?.data);
    console.log("Status:", err.response?.status);
    console.log("Message:", err.message);
    setLoading(false)
     setError(err?.response?.data?.message)
}

  }

  return (
    <div className="w-full h-screen bg-gradient-to-br from-black via-[#080d1a] to-[#101b35] flex flex-col justify-center items-center">
      <div className="w-[90%] lg:max-w-[60%] h-[600px] bg-white rounded-2xl flex justify-center items-center overflow-hidden border-2 border-[#1a1d23]">
        <div className="w-full lg:w-[50%] h-full bg-white flex flex-col items-center p-[10px] gap-[20px] ">
          <div className="font-stretch-semi-expanded text-3xl mt-2  text-blue-500 flex items-center">
            Sign up to <span className=""><img className="w-[170px] h-[80px]" src={lilvybe}></img></span>
          </div>
          <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[15px] border-2 border-black"
            onClick={() => {
              setInputClicked({ ...inputClicked, name: true });
            }}
          >
            <label
              htmlFor="name"
              className={`text-gray-700 left-[20px] p-[5px] absolute bg-white text-[15px] ${inputClicked.name ? "top-[-15px]" : ""}`}
            >
              Enter your name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
              className="w-full h-full rounded-2xl px-[20px] outline-none border-0"
              required
            />
          </div>
          <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[15px] border-2 border-black"
            onClick={() => {
              setInputClicked({ ...inputClicked, userName: true });
            }}
          >
            <label
              htmlFor="userName"
              className={`text-gray-700 left-[20px] p-[5px] absolute bg-white text-[15px] ${inputClicked.userName ? "top-[-15px]" : ""}`}
            >
              Enter your Username
            </label>
            <input
              type="text"
              id="userName"
              value={userName}
              onChange={(e) => {
                setUsername(e.target.value);
              }}
              className="w-full h-full rounded-2xl px-[20px] outline-none border-0"
              required
            />
          </div>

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
          <div
            className="relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[15px] border-2 border-black"
            onClick={() => {
              setInputClicked({ ...inputClicked, password: true });
            }}
          >
            <label
              htmlFor="password"
              className={`text-gray-700 left-[20px] p-[5px] absolute bg-white text-[15px] ${inputClicked.password ? "top-[-15px]" : ""}`}
            >
              Enter your password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              className="w-full h-full rounded-2xl px-[20px] outline-none border-0"
              required
            />
            {showPassword ? (
              <FaEyeSlash
                className="absolute cursor-pointer right-[20px] w-[25px] h-[25px]"
                onClick={() => {
                  setShowPassword(false);
                }}
              />
            ) : (
              <FaEye
                className="absolute cursor-pointer right-[20px] w-[25px] h-[25px]"
                onClick={() => {
                  setShowPassword(true);
                }}
              />
            )}
          </div>

          <button className="p-4 bg-black  text-white rounded-2xl w-[90%] hover:bg-blue-900 " onClick={()=>{
            sendData()
          }} disabled={loading}> 
            {loading? <ClipLoader size={30} color="white"/>: "SignUp"}
          </button>

          <p>already have an account <Link to="/signin"><span className=" text-blue-600 cursor-pointer">signin</span></Link></p>
           <p className="mt-1 text-pink-700 ">{error}</p>
        </div>
        <div className="lg:w-[50%] h-full hidden lg:flex justify-center items-center bg-[#000000] flex-col gap-[10px] text-white text-[16px] font-semibold rounded-l-[30px] shadow-2xl shadow-black">
          <div>
            {/* <span>Signup To</span> */}
            <img src={logo} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
