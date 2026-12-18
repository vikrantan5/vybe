import {  Navigate, Route, Routes } from "react-router-dom"
import Signup from "./pages/Signup"
import Signin from "./pages/Signin"
import Dashboard from "./pages/Dashboard"
import ForgotPassword from "./pages/ForgotPassword"
import Home from "./pages/Home"
import { useSelector } from "react-redux"
import getCurrentUser from "./hooks/getCurrentUser"


function App() {
getCurrentUser()
const {userData} = useSelector(state=>state.user)


  return (
   <Routes>
    <Route path="/signup" element={!userData?<Signup/> :<Navigate to={"/"}/>}/>
    <Route path="/signin" element={!userData?<Signin/> :<Navigate to={"/"}/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/" element={userData ?<Home/> : <Navigate to={"/signin"}/>}/>
    <Route path="/forgot-password" element={!userData?<ForgotPassword/>:<Navigate to={"/"}/>}/>
   </Routes>
   
  )
}

export default App
