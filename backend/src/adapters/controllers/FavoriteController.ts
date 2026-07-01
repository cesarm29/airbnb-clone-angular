import { Router, Request, Response } from 'express';
import { IFavoriteService } from '../../core/ports/inbound/IFavoriteService';
import { IAuthService } from '../../core/ports/inbound/IAuthService';
import { authMiddleware } from '../middleware/authMiddleware';

export function createFavoriteRouter(favoriteService: IFavoriteService, authService: IAuthService): Router {
  const router = Router();

  router.post('/:listingId/toggle', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const result = await favoriteService.toggle(user.userId, req.params.listingId);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const favorites = await favoriteService.findByUser(user.userId);
      res.json(favorites);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/:listingId/check', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const favorited = await favoriteService.check(user.userId, req.params.listingId);
      res.json({ favorited });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
