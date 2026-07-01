import express from 'express';
import cors from 'cors';
import { IAuthService } from './core/ports/inbound/IAuthService';
import { IListingService } from './core/ports/inbound/IListingService';
import { IBookingService } from './core/ports/inbound/IBookingService';
import { IReviewService } from './core/ports/inbound/IReviewService';
import { IFavoriteService } from './core/ports/inbound/IFavoriteService';
import { createAuthRouter } from './adapters/controllers/AuthController';
import { createListingRouter } from './adapters/controllers/ListingController';
import { createBookingRouter } from './adapters/controllers/BookingController';
import { createReviewRouter } from './adapters/controllers/ReviewController';
import { createFavoriteRouter } from './adapters/controllers/FavoriteController';
import { createHealthRouter } from './adapters/controllers/HealthController';

export interface AppDependencies {
  authService: IAuthService;
  listingService: IListingService;
  bookingService: IBookingService;
  reviewService: IReviewService;
  favoriteService: IFavoriteService;
}

export function createApp(deps: AppDependencies) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api', createHealthRouter());
  app.use('/api/auth', createAuthRouter(deps.authService));
  app.use('/api/listings', createListingRouter(deps.listingService, deps.authService));
  app.use('/api/bookings', createBookingRouter(deps.bookingService, deps.authService));
  app.use('/api/reviews', createReviewRouter(deps.reviewService, deps.authService));
  app.use('/api/favorites', createFavoriteRouter(deps.favoriteService, deps.authService));

  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err);
    res.status(err.statusCode || 500).json({ error: err.message || 'Internal server error' });
  });

  return app;
}
