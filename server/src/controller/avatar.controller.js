import imageKit from "../config/imagekit.congif.js";
import ApiError from "../utils/ApiError.js";
import userModel from "../model/user.model.js";

export const uploadAvatar = async (req ,res , next)=>{
    try{
        const file = req.file;
        if(!file){
            throw new ApiError("please select an image",400);
        }

        const result = await imageKit.upload({
            file: file.buffer,
            fileName:file.originalname

        });
        return res.status(200).json({
            sucess :true,
            message :"avatar uploaded successfully",
            avatar: result.url
        });


    }catch(error){
        next(error);

    }
};