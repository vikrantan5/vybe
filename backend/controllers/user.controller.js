import User from "../models/user.model.js"


export const getCurrentUser =async(req , res)=>{

    try{

        const userId = req.userId
        const user =await User.findById(userId)

        if(!user){
            return res.status(400).json({
                message:"user not exists"
            })
        }

        return res.status(200).json({
            message:"this is your user",
            data:user
        })

        
    }
    catch(err){
        return res.status(500).json({
            message:`there is some error in fetchin user ${err.message}`
        })
    }
}