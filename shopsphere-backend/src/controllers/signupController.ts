import { Request, Response } from "express";
import { hashPassword } from "../utils/hash";
import { getUserByEmail, createUser } from "../services/signupService";
import { generateToken } from "../utils/jwt";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordRegex = /^.{6,}$/;

export const handleUserSignup = async(req:Request, res:Response)=>{
    try{
        const{first_name, last_name, email, password} = req.body;

        if(!first_name || !last_name || !email || !password){
            return res.status(400).json({message: "All fields are required"});
        }

        if(!emailRegex.test(email)){
            return res.status(400).json({message: "Invalid email format"});
        }

        if(!passwordRegex.test(password)){
            return res.status(400).json({message: "Password must be at least 6 characters"});
        }

        const existingUser = await getUserByEmail(email);
        if (existingUser){
            return res.status(409).json({message: "User already exists"});
        }

        const hashedPassword = await hashPassword(password)

        const newUser = await createUser({first_name, last_name, email, password: hashedPassword});

        const token = generateToken({id: newUser.id, email: newUser.email});
        return res.status(201).json({message: "Registered successfully", token});

        }catch(error){
            console.error(error);
            return res.status(500).json({message: "Internal server error"});
        }
    }

