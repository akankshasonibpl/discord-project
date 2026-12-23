import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import authRoutes from "../routes/auth.routes.js";
import cookieParser from "cookie-parser";
import avatarRoutes from "../routes/avatar.routes.js";
import errorMiddleware from "../middleware/error.middleware.js";

const app = express();

 app.use(express.json());
 app.use(express.urlencoded({extended:true}))
 
 app.use(cookieParser())
 app.use(morgan("dev"))
 app.use(helmet())

 app.get('/api/helth',(req,res)=>{
    res.status(200).json({
        sucess:true,
        message:"api is running"
    })
 })
 app.use((req, res, next) => {
    console.log("REQUEST RECEIVED:", req.method, req.url);
    next();
});

 app.use("/api/auth",authRoutes);
 app.use ("/api/avatar",avatarRoutes);
 app.use(errorMiddleware);

 

 export default app;
