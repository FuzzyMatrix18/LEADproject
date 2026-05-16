import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import type { SomeZodObject } from 'zod'; // Switched to SomeZodObject for safer parsing types

export const validate = (schema: SomeZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error: unknown) { // Explicitly typed as unknown to eliminate ts(7006)
      if (error instanceof ZodError) {
        res.status(400).json({
          status: 'fail',
          message: 'Validation failed',
          errors: error.errors.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
          })),
        });
        return;
      }
      next(error);
    }
  };
};