import db from '../configuration/db';

export const getUserByEmail = async (email: string)=>{
    return db.oneOrNone(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );   
};

