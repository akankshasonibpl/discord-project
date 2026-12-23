import { createUser,
        findUserByEmail ,
        findUserById,
        updateUserById
    } from "../dao/auth.dao.js";

import {generateToken} from "../utils/token.js"
import bcrypt from "bcryptjs";

export const registerUser = async(data)=>{
    const {email} = data
    const alreadyExists = await findUserByEmail(email)

    if(alreadyExists){
        throw Error("user already exist")
        
    }

    const user = await createUser(data)
    
    const accessToken = generateToken(user._id,"15min")
    const refreshToken = generateToken(user._id,"2d")
    
    
    return{
        user,
        accessToken,
        refreshToken

    }
}

export const loginUser = async (data)=>{
    const {email,password} = data;
    const user = await findUserByEmail(email)

    if(!user){
        throw Error ("user not found")
    }
   const isMatch = await bcrypt.compare(password,user.password);
   if (!isMatch ){
    throw Error("invalid email and password ");
    
   }

   const accessToken = generateToken (user._id,"15min");
   const refreshToken = generateToken(user._id,"2d");     

   return {
   user,
   accessToken,
   refreshToken
}
};

export const getUserProfile = async (id) => {
    const user = await findUserById(id);

    if (!user) {
        throw Error("user not found");
    }

    return user;
};

export const updateUserProfile = async (id, data)=>{
    const user = await updateUserById(id, data);

    if(!user){
        throw Error ("user not found");
    }

    return user;
}


export const changeUserPassword = async (id, data) => {

    const { currentPassword, newPassword } = data;

    const user = await findUserById(id);

    if (!user) {
        throw Error("user not found");
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
        throw Error("current password is incorrect");
    }

    user.password = newPassword;

    await user.save();

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar
    };
};
