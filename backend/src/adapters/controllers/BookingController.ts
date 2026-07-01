import { Router, Request, Response } from 'express';
import { IBookingService } from '../../core/ports/inbound/IBookingService';
import { IAuthService } from '../../core/ports/inbound/IAuthService';
import { authMiddleware } from '../middleware/authMiddleware';

export function createBookingRouter(bookingService: IBookingService, authService: IAuthService): Router {
  const router = Router();

  router.post('/', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const booking = await bookingService.create({ ...req.body, guestId: user.userId });
      res.status(201).json(booking);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  router.get('/guest', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const bookings = await bookingService.findByGuest(user.userId);
      res.json(bookings);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/host', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const bookings = await bookingService.findByHost(user.userId);
      res.json(bookings);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.put('/:id/cancel', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const booking = await bookingService.cancel(req.params.id, user.userId);
      res.json(booking);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  return router;
}
