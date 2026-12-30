import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";

const app = express();
app.use(helmet());
app.disable("x-powered-by");


app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

app.use(cookieParser());


app.get("api/v1/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is running" });
});

export default app;