import { Router, Request, Response } from 'express';
import { IListingService } from '../../core/ports/inbound/IListingService';
import { IAuthService } from '../../core/ports/inbound/IAuthService';
import { authMiddleware, optionalAuthMiddleware } from '../middleware/authMiddleware';

export function createListingRouter(listingService: IListingService, authService: IAuthService): Router {
  const router = Router();

  router.post('/', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const listing = await listingService.create({ ...req.body, hostId: user.userId });
      res.status(201).json(listing);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  router.get('/search', async (req: Request, res: Response) => {
    try {
      const { city, checkIn, checkOut, guests, minPrice, maxPrice, propertyType, limit, offset } = req.query;
      const listings = await listingService.search({
        city: city as string,
        checkIn: checkIn as string,
        checkOut: checkOut as string,
        guests: guests ? parseInt(guests as string) : undefined,
        minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
        propertyType: propertyType as any,
        limit: limit ? parseInt(limit as string) : undefined,
        offset: offset ? parseInt(offset as string) : undefined,
      });
      res.json(listings);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/my-listings', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const listings = await listingService.findByHost(user.userId);
      res.json(listings);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  router.get('/:id', optionalAuthMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const listing = await listingService.findById(req.params.id);
      res.json(listing);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  router.put('/:id', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      const listing = await listingService.update(req.params.id, user.userId, req.body);
      res.json(listing);
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  router.delete('/:id', authMiddleware(authService), async (req: Request, res: Response) => {
    try {
      const user = (req as any).user;
      await listingService.delete(req.params.id, user.userId);
      res.status(204).send();
    } catch (err: any) {
      res.status(err.statusCode || 500).json({ error: err.message });
    }
  });

  return router;
}
