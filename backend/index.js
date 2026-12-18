
import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/database.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/user.routes.js"
dotenv.config()

const app = express()
const PORT=process.env.PORT || 5001
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json())
app.use(cookieParser())

app.get("/" , (req ,res)=>{
    res.send("chal rha h ")
})


app.use("/api/auth" , authRouter)
app.use("/api/user" , userRouter)


connectDB().then(()=>{
    console.log("connected to DB")
    app.listen(PORT , ()=>{
    console.log(`the server is running on the prt ${PORT}`)
})
})

