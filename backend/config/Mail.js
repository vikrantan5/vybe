import nodeMailer from "nodemailer"
import dotenv from "dotenv"

dotenv.config()

const transporter = nodeMailer.createTransport({
  service: "Gmail",
  port: 465,
  secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});



const sendMail = async(to , otp)=>{
    transporter.sendMail({
        from:process.env.EMAIL,
        to,
        subject:"Reset Your Password",
        html:`<p>Your OTP for password reset is <b>${otp} </b> it exprieres in 5 minues </p>`

    })
}

export default sendMail