import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (error instanceof ZodError) {
    res.status(400).json({
      message: 'Gecersiz istek verisi',
      errors: error.flatten(),
    });
    return;
  }

  res.status(500).json({
    message: error.message || 'Beklenmeyen sunucu hatasi',
  });
};
