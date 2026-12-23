import userModel from "../model/user.model.js";

export const createUser = async (data) => {
    return await userModel.create(data);
};

export const findUserByEmail = async (email) => {
    return await userModel.findOne({ email }).select("+password");
};

export const findUserById = async (id) => {
    return await userModel.findById(id).select("+password");
};

export const updateUserById = async (id,data)=>{
    return await userModel.findByIdAndUpdate(
        id,
        data,
        {new: true,runValidators:true}

    );
};