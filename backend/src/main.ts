import { createApp } from './app';
import { AuthService } from './core/services/AuthService';
import { ListingService } from './core/services/ListingService';
import { BookingService } from './core/services/BookingService';
import { ReviewService } from './core/services/ReviewService';
import { FavoriteService } from './core/services/FavoriteService';
import { PgUserRepository } from './adapters/repositories/PgUserRepository';
import { PgListingRepository } from './adapters/repositories/PgListingRepository';
import { PgBookingRepository } from './adapters/repositories/PgBookingRepository';
import { PgReviewRepository } from './adapters/repositories/PgReviewRepository';
import { PgFavoriteRepository } from './adapters/repositories/PgFavoriteRepository';
import { initDatabase } from './adapters/database/init';

async function main() {
  await initDatabase();

  const userRepository = new PgUserRepository();
  const listingRepository = new PgListingRepository();
  const bookingRepository = new PgBookingRepository();
  const reviewRepository = new PgReviewRepository();
  const favoriteRepository = new PgFavoriteRepository();

  const authService = new AuthService(userRepository);
  const listingService = new ListingService(listingRepository);
  const bookingService = new BookingService(bookingRepository);
  const reviewService = new ReviewService(reviewRepository);
  const favoriteService = new FavoriteService(favoriteRepository);

  const app = createApp({
    authService,
    listingService,
    bookingService,
    reviewService,
    favoriteService,
  });

  const PORT = 3091;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

main().catch(console.error);
