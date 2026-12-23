import validate from "../middleware/validate.middleware.js";
import { registerShemaValidation ,loginSchemavalidation, changePasswordValidation } from "../validators/auth.validators.js";
import express from "express";
import {register,logout,login, getCurrentUser,updateProfile,changePassword} from "../controller/auth.controller.js"
import { authMiddleware } from "../middleware/auth.middleware.js";

const router =  express.Router()

console.log("AUTH ROUTES LOADED");
router.post("/register",validate(registerShemaValidation),register);

console.log("LOGIN ROUTE REGISTERED");
router.post("/login",validate (loginSchemavalidation),login);
 
router.post("/logout",logout);


router.get("/me",authMiddleware,getCurrentUser);

router.put("/update-profile",authMiddleware,updateProfile);

router.put("/change-password",authMiddleware,validate(changePasswordValidation),changePassword);

export default router;