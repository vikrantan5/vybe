

import express from "express"
import { resetPassword, sendOtp, signIn, signOut, signUp, verifOtp } from "../controllers/auth.controller.js"
import isAuth from "../middlewares/isAuth.js";


const authRouter = express.Router()

authRouter.post("/signup" , signUp);
authRouter.post("/signin" , signIn);
authRouter.post("/signout" , signOut);
authRouter.post("/sendOtp" , sendOtp);
authRouter.post("/verifyOtp" , verifOtp);
authRouter.post("/resetPassword" , resetPassword);

export default authRouter