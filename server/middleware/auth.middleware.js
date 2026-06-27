import jwt from "jsonwebtoken";


export const authMiddleware = async (req,res,next) => {
  try{
    const header = req.headers.authorization;
    if(!header) {
        return res.status(400).json({message: "Token not found!"})
    }
    const token = header.split(" ")[1];
    const decodeData = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decodeData;
    next();
  }catch(error){
    res.status(400).json({message: "Invalid token!"})
  }

}
