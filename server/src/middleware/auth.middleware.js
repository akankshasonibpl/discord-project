 
import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";

export const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.accessToken;

        if (!token) {
            throw new ApiError("Unauthorized: Token not found", 401);
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        );

        req.user = decoded;

        next();

    } catch (error) {
        next(error);
    }
};
