import { Request, Response } from "express";
import { getUserByEmail } from "../services/loginService";
import { comparePassword } from "../utils/hash";
import { generateToken } from "../utils/jwt";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRegex = /^.{6,}$/;

export const handleUserLogin = async (req: Request, res: Response)=>{
    try{
        const{email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({message: "All fields are required"});
        }

        if(!emailRegex.test(email)){
            return res.status(400).json({message: "Invalid email format"});
        }

        if(!passwordRegex.test(password)){
            return res.status(400).json({message: "Password mus be atleast 6 characters "});
        }

        const existingUser = await getUserByEmail(email);
        if(!existingUser){
            return res.status(404).json({message: "You dont have an account"});
        }

        const isValidPassword = await comparePassword(password, existingUser.password);
        if(!isValidPassword){
            return res.status(401).json({message: "Unauthorized"});
        }

        const token = generateToken({id: existingUser.id, email: existingUser.email});
        return res.status(200).json({message: "Login successfully", token});
        
    }catch(error){
        console.error(error)
        return res.status(500).json({message: "Internal server error"});
    }
}