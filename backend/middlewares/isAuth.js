import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const isAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if(!token){
        return res.status(400).json({
            message:"pleae sign in"
        })
    }

    const tokenData = await jwt.verify(token, process.env.JWT_SECRET);

    const { userId } = tokenData;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(400).json({
        message: `user not exist signin again`,
      });
    }

    req.userId = userId;
    next();
  } catch (err) {
    return res.status(500).json({
      message: `there is some error in userAuth middleware ${err.message}`,
    });
  }
};

export default isAuth;
