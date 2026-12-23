const errorMiddleware = (err,req ,res,next)=>{

    const statusCode = err.statusCode || 500;
    const message = err.message || "internal server error"

    return res.status(statusCode).json({
        sucess :false,
        message : message,
        error : err.errors ||[]
    });
};
export default errorMiddleware;