import { Router, Request, Response } from 'express';
import { IReviewService } from '../../core/ports/inbound/IReviewService';
import { IAuthService } from '../../core/ports/inbound/IAuthService';
import { authMiddleware } from '../middleware/authMiddleware';

export function createReviewRouter(reviewService: IReviewService, authService: IAuthService): Router {
  const router = Router();

  router.post('/', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const review = await reviewService.create({ ...req.body, userId: user.userId });
      res.status(201).json(review);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  router.get('/listing/:listingId', async (req: Request, res: Response) => {
    try {
      const reviews = await reviewService.findByListing(req.params.listingId);
      res.json(reviews);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
