import type { Request, Response, NextFunction } from "express";
import { HttpError } from "../shared/errors/http-error";
import { ZodError } from "zod";

export function notFound(req: Request, res: Response) {
  return res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // 1. Application errors
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      error: err.message,
    });
  }

  // 2. Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "Validation failed",
      details: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  // 3. Invalid JSON request body
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      error: "Request body is not valid JSON",
    });
  }

  // 4. Unexpected server errors
  console.error(err);

  return res.status(500).json({
    error: "Something went wrong",
  });
}
