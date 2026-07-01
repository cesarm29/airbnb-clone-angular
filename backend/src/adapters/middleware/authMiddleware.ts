import { Request, Response, NextFunction } from 'express';
import { IAuthService } from '../../core/ports/inbound/IAuthService';

export function authMiddleware(authService: IAuthService) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      _res.status(401).json({ error: 'No token provided' });
      return;
    }
    const token = header.substring(7);
    try {
      const payload = authService.verifyToken(token);
      (req as any).user = payload;
      next();
    } catch {
      _res.status(401).json({ error: 'Invalid token' });
    }
  };
}

export function optionalAuthMiddleware(authService: IAuthService) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      next();
      return;
    }
    const token = header.substring(7);
    try {
      const payload = authService.verifyToken(token);
      (req as any).user = payload;
    } catch {
      // ignore
    }
    next();
  };
}
