import db from '../configuration/db';
import {User} from '../models/userModel';


export const getUserByEmail = async(email: string)=>{
    return db.oneOrNone(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );
};

export const createUser = async (user: User)=>{
    return db.one(
        "INSERT INTO users (first_name, last_name, email, password) VALUES($1, $2, $3, $4) RETURNING id,  first_name, last_name,  email",
        [user.first_name, user.last_name, user.email, user.password]
    );
};