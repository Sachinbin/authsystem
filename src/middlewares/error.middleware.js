import ApiError from "../utils/ApiError.js";
import env from "../config/env.js";

const errorHandler = (err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    let statusCode = 500;
    let message = "Internal Server Error";
    let errors = [];

    // Custom application errors
    if (err instanceof ApiError) {
        statusCode = err.statusCode;
        message = err.message;
        errors = err.errors;
    }

    // MongoDB invalid ObjectId
    else if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    // MongoDB duplicate key
    else if (err.code === 11000) {
        statusCode = 409;
        message = "Resource already exists";
    }

    // Mongoose validation error
    else if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Validation failed";

        errors = Object.keys(err.errors).map((field) => ({
            field,
            message: "Invalid field value"
        }));
    }

    // Invalid JWT
    else if (err.name === "JsonWebTokenError") {
        statusCode = 401;
        message = "Invalid access token";
    }

    // Expired JWT
    else if (err.name === "TokenExpiredError") {
        statusCode = 401;
        message = "Access token expired";
    }

    // Invalid JSON request body
    else if (err.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON request body";
    }

    // Request body too large
    else if (err.type === "entity.too.large") {
        statusCode = 413;
        message = "Request body too large";
    }

    if (statusCode >= 500) {
        console.error("Server error:", err.name);

        if (env.NODE_ENV === "development") {
            console.error(err.stack);
        }
    }

    return res.status(statusCode).json({
        statusCode,
        success: false,
        message,
        errors,

        ...(env.NODE_ENV === "development" && {
            stack: err.stack
        })
    });
};

export default errorHandler;