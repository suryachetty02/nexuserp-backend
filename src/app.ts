import express, { Application, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";

import routes from "./routes";

const app: Application = express();

/**
 * Security Middleware
 */
app.use(helmet());

/**
 * Enable Cross-Origin Requests
 */
app.use(cors());

/**
 * Compress Responses
 */
app.use(compression());

/**
 * Request Logger
 */
app.use(morgan("dev"));

/**
 * Parse JSON Body
 */
app.use(express.json());

/**
 * Parse URL Encoded Body
 */
app.use(express.urlencoded({ extended: true }));

/**
 * Register All API Routes
 */
app.use("/api/v1", routes);

/**
 * 404 Handler
 */
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

export default app;