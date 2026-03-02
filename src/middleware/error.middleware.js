export const errorHandler=(err,req,res,next)=>{
    const statusCode=res.statusCode || 500;
    const message=err.message || "Internal Server Error";
    res.status(statusCode).json({
        message:message,
        stack:err.stack
    })
}

export const notFound=(req,res,next)=>{
    const error=new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
}
