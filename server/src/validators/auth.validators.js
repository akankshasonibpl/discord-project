 
import { z } from "zod";

// Register Validation
export const registerShemaValidation = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Please enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters")
});

// Login Validation
export const loginSchemavalidation = z.object({
    email: z.email("Please enter a valid email"),
    password: z.string().min(1, "Password is required")
});

// Change Password Validation
export const changePasswordValidation = z.object({
    currentPassword: z.string().min(1, "Current password is required"),

    newPassword: z.string().min(8, "New password must be at least 8 characters"),

    confirmPassword: z.string().min(1, "Confirm password is required")

}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "New password and confirm password do not match",
    path: ["confirmPassword"]
});
