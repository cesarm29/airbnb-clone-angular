import { Router, Request, Response } from 'express';
import { IAuthService } from '../../core/ports/inbound/IAuthService';
import { authMiddleware } from '../middleware/authMiddleware';

export function createAuthRouter(authService: IAuthService): Router {
  const router = Router();

  router.post('/register', async (req: Request, res: Response) => {
    try {
      const { email, password, name } = req.body;
      const result = await authService.register(email, password, name);
      res.status(201).json(result);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  router.post('/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      res.json(result);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  router.get('/me', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const { userId, email, isHost } = (req as any).user;
      res.json({ id: userId, email, isHost });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
