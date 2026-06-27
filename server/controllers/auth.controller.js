import UserModel from "../models/user.schema.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"

export const registerController = async (req , res) => {
    try {
        console.log(req.body);
        const {name, email, password, role} = req.body;
        if(!name || !email || !password || !role){
            return res.status(400).json( {message: "All field are required !"})
        }
        const existingUser = await UserModel.findOne({email: email});
        if(existingUser){
          return res.status(400).json({message: "User already exists !"}); 
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new UserModel({
            name: name,
            email: email,
            password: hashedPassword,
            role: role
        });
        await user.save()
        res.status(200).json({
            message: "User registered successfully", user: {name: name, email: email, password: hashedPassword, role: role}
        })
    }catch(error){
        res.status(500).json({message: "User not registered !", error: error.message})
    }
}

export const loginController = async (req, res) => {
    try{
        const {email, password} = req.body
        if(!email || !password){
            return res.status(400).json({message: "All fields are required"})
        }
        const user = await UserModel.findOne({email: email})
        if(!user){
           return res.status(400).json({message: "User does not exist"})
        }
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if(!isPasswordValid){
           return res.status(400).json({message: "Password is invalid!"})
        }
        const token = jwt.sign({id: user._id, role: user.role}, process.env.JWT_SECRET);
        res.status(200).json({message: "Login successful", token, user: {id: user._id, name: user.name, email: user.email, role: user.role}})
    }catch(error){
        res.status(500).json({messsage: "Error login in!"})
    }
}

