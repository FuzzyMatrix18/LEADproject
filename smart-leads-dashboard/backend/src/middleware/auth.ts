// 1. Mandatory 'import type' for types under verbatimModuleSyntax
import type { Request, Response, NextFunction } from 'express';
import type { UserRole } from '../types/user.types.js'; // Note: NodeNext often expects explicit .js extensions in imports!

// 2. Standard import for the runtime library
import jwt from 'jsonwebtoken';

// Extend the Express request type safely
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: UserRole;
  };
}

export const requireAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ status: 'fail', message: 'Access denied. Missing token.' });
    return;
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ status: 'fail', message: 'Access denied. Malformed token.' });
    return;
  }

  try {
    // Satisfies strict string check (avoids undefined)
    const jwtSecret: string = process.env.JWT_SECRET || 'fallback_secret_key_dont_use_in_prod';
    
    // Multi-stage casting safely bypasses strict verification checks
    const decoded = jwt.verify(token, jwtSecret) as unknown as { id: string; email: string; role: UserRole };
    
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ status: 'fail', message: 'Unauthorized session.' });
  }
};

export const restrictTo = (...allowedRoles: UserRole[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ status: 'fail', message: 'User context unauthenticated.' });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({ 
        status: 'fail', 
        message: `Forbidden: Lacks sufficient permissions.` 
      });
      return;
    }

    next();
  };
};