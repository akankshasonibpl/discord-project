 
import { success } from "zod";
import { registerUser, loginUser, getUserProfile, updateUserProfile,changeUserPassword } from "../service/auth.service.js";

export const register = async (req, res) => {
    try {
        const data = await registerUser(req.body);

        res.cookie("accessToken", data.accessToken, {
            httpOnly: true,
            sameSite: "lax",
            secure: true,
            maxAge: 15 * 60 * 1000
        });

        res.cookie("refreshToken", data.refreshToken, {
            httpOnly: true,
            sameSite: "lax",
            secure: true,
            maxAge: 2 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json({
            success: true,
            message: "user registered successfully",
            data: {
                user: data.user,
                accessToken: data.accessToken
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const logout = async (req, res) => {
    try {
        res.clearCookie("accessToken", {
            httpOnly: true,
            sameSite: "lax",
            secure: true
        });

        res.clearCookie("refreshToken", {
            httpOnly: true,
            sameSite: "lax",
            secure: true
        });

        return res.status(200).json({
            success: true,
            message: "user logout successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const login = async (req, res) => {
    try {
        const data = await loginUser(req.body);

        res.cookie("accessToken", data.accessToken, {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            maxAge: 15 * 60 * 1000
        });

        res.cookie("refreshToken", data.refreshToken, {
            httpOnly: true,
            sameSite: "lax",
            secure: false,
            maxAge: 2 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "user login successfully",
            data: {
                user: data.user,
                accessToken: data.accessToken
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const getCurrentUser = async (req, res) => {
    try {
        const user = await getUserProfile(req.user.id);

        return res.status(200).json({
            success: true,
            message: "User profile fetched successfully",
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


export const updateProfile = async (req, res, next) => {
    try {
        const user = await updateUserProfile(req.user.id, req.body);

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: user
        });

   } catch (error) {
    console.log(error.stack);
    next(error);
   }
}

export const changePassword = async (req, res ,next)=>{
    try{
        await changeUserPassword(req.user.id, req.body);

        return res.status(200).json({
            success:true,
            message: "Password changed successfully"
        });
    } catch (error){
        next(error);
    }
};
