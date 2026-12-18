import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserdata } from "../redux/userSlice";


function getCurrentUser(){

    const dispatch = useDispatch()
    useEffect(()=>{

        const fetchUser = async()=>{
            try{

                const result = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/user/getcurruser` , {withCredentials:true})

                dispatch(setUserdata(result.data))
            }
            catch(err){
                console.log(err)
            }
        }
        fetchUser()
    },[])
}

export default getCurrentUser