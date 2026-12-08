import { Request, Response, NextFunction } from "express";

interface ErrorResponse {
  status?: number;
  message: string;
}

// Centralized error handling middleware
const errorMiddleware = (
  err: ErrorResponse,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err); // Log the error for debugging

  // Default error response
  const status = err.status || 500; // Default to 500 if no status provided
  const message = err.message || "Internal Server Error";

  res.status(status).json({
    success: false,
    status,
    message,
  });
};

export default errorMiddleware;
