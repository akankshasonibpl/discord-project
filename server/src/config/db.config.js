
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config()

export const connectdb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("mongoDB connected successfully");

        await mongoose.connection.db.createCollection("test");

        console.log("test collection created");

    } catch (error) {
        console.log("mongoose connected failed:", error);
    }
};

export default connectdb;