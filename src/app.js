import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import errorMidddleware from "./middlewares/error.middleware.js";
import notFoundMiddleware from "./middlewares/notFound.middleware.js";
import asyncHandler from "./utils/AsyncHnadler.js";
import ApiResponse from "./utils/ApiResponse.js";
import ApiError from "./utils/ApiError.js";

const app = express();

app.use(helmet());
app.disable("x-powered-by");


app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.use(cookieParser());


app.get("/health", asyncHandler((req, res) =>{
  res.status(200).json(new ApiResponse(
    200,
    "Health Server",
    null,
  ))
}))

app.get('/error',asyncHandler( (req,res) =>{
  throw new ApiError(400,'Testing custom error')
}))

app.use(errorMidddleware);
app.use(notFoundMiddleware)

export default app;