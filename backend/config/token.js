import jwt from "jsonwebtoken";

const generateToken = async (userId) => {
  try {
    const token = await jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: "10y",
    });

    return token;
  } catch (err) {
    return res.status(400).json({
      message: "therre is some error in generating the token",
      data: err.message,
    });
  }
};

export default generateToken;
