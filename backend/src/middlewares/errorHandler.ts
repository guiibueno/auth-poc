import { type Request, type Response, type NextFunction } from 'express';

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  res.status(500).json({
    error: 'InternalServerError',
    message: 'Internal server error',
  });
}