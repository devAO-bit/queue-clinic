import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import { errorMiddleware } from "./common/middleware/error.middleware";
import routes from "./routes";


const app = express();

app.use(cors());

app.use(helmet());

app.use(compression());

app.use(express.json());

app.use(cookieParser());

app.use(morgan("dev"));

app.use(errorMiddleware);

app.use("/api/v1", routes);

app.get("/", (_, res) => {
  res.json({
    success: true,
    message: "Queue Management API Running",
  });
});

export default app;