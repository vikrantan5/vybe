import sendMail from "../config/Mail.js";
import generateToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";


export const signUp = async (req, res) => {
  try {
    const { name, email, password, userName } = req.body;

    const findByEmail = await User.findOne({ email });

    if (findByEmail) {
      return res.status(400).json({
        message: "user already exist !!",
      });
    }

    const findByUsername = await User.findOne({ userName });

    if (findByUsername) {
      return res.status(400).json({
        message: "userName already exist !!",
      });
    }

    if(password.length<6){
        return res.status(400).json({message:"password must be atleast 6 character s"})
    }

    const hashedpass = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      userName,
      email,
      password: hashedpass,
    });

    await user.save()

    const myToken = await generateToken(user._id);

    res.cookie("token", myToken, {
      httpOnly: true,
      maxAge: 10 * 365 * 60 * 60 * 1000,
      secure: false,
      sameSite: "Strict",
    });

    return res.status(201).json({
      message: "user created successfully",
      data: user,
    });
  } catch (err) {
    return res.status(500).json({
      message: `there is some error in user creation ${err.message} `,
    });
  }
};










export const signIn = async (req, res) => {
  try {
    const { userName, password } = req.body;

    const findUser = await User.findOne({ userName });

    if (!findUser) {
      return res.status(400).json({
        message: "user not exist !!",
      });
    }

    const realPassword = findUser.password;

    const isPasswordMatched = await bcrypt.compare(password, realPassword);

    if (!isPasswordMatched) {
      return res.status(400).json({
        message: "invalid credentials",
      });
    }

    const myToken = await generateToken(findUser._id);

    res.cookie("token", myToken, {
      httpOnly: true,
      maxAge: 10 * 365 * 60 * 60 * 1000,
      secure: false,
      sameSite: "Strict",
    });

    return res.status(201).json({
      message: "user Loggedin successfully",
      data: findUser,
    });
  } catch (err) {
    return res.status(500).json({
      message: `there is some error in user creation ${err.message} `,
    });
  }
};















export const signOut = async(req , res)=>{
    try{

        res.clearCookie("token" ,{
            httpOnly:true,
            
            secure:false,
            sameSite:"Strict"
            
        })

        res.status(200).json({message:`logged out successfully`})

    }
    catch(err){
        res.status(500).json({
            message:`there is some error in signout ${err.message}`
        })
    }
}



export const sendOtp = async (req , res)=>{
  try{

    const {email} = req.body;
    const user = await User.findOne({email})

    if(!user){
      return res.status(400).json({
        message:"User not found"
      })
    }

    const otp = Math.floor(1000+Math.random() *9000).toString()


    user.resetOtp = otp
    user.otpExpire =  Date.now() +5*60*1000

    user.isOtpVerified = false

   await  user.save()

   await sendMail(email , otp)

   return res.status(200).json({
    message:"email sent successfully"
   })
  }
  catch(err){
    res.status(500).json({
      message:`there is an eeroror in the sendOtp ${err.message}`
    })
  }
}




export const verifOtp = async(req , res)=>{
  try{

    const {email , otp} = req.body

    const user =await User.findOne({email})

    if(!user || user.resetOtp != otp || user.otpExpire <Date.now()){

      return res.status(400).json({
        message:"password cant be chnages this time exipired otp"
      })
    }

    user.isOtpVerified = true,
    user.resetOtp = undefined,
    user.otpExpire = undefined

    await user.save()

    return res.status(200).json({
      message:"otp verified"
    })

  }
  catch(err){
    res.status(500).json({
      message:`there is an eeroror in the verifyotp ${err.message}`
    })
  }
}


export const resetPassword = async(req , res)=>{
  try{
      if(!user ||!user.isOtpVerified){
         return res.status(400).json({
        message:"otp verification required"
      })
       }
    const {email , password} = req.body

       const user =await User.findOne({email})

 


       const hashedPassword = await bcrypt.hash(password , 10)

       user.password = hashedPassword
       user.isOtpVerified = false;
       await user.save();
         return res.status(200).json({
      message:"password changes successf8ullty"
    })


  }
  catch(err){
    res.status(500).json({
      message:`there is an eeroror in the resetPassword ${err.message}`
    })
  }
}