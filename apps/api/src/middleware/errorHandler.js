import { env } from '../config/env.js';

export function notFound(req, _res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

export function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;
  const response = {
    success: false,
    message: error.message || 'Unexpected server error'
  };

  if (error.details) response.details = error.details;
  if (env.NODE_ENV !== 'production') response.stack = error.stack;

  res.status(statusCode).json(response);
}
