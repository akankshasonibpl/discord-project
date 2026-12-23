import express from "express";
import upload from "../config/multer.config.js";
import { uploadAvatar } from "../controller/avatar.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";


const router = express.Router();



router.post (
    "/upload",
    authMiddleware,
    upload.single("avatar"),
    uploadAvatar);


export default router;