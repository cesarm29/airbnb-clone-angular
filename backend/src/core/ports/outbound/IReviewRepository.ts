import { Review, ReviewCreateInput } from '../../domain/entities/Review';

export interface IReviewRepository {
  create(input: ReviewCreateInput): Promise<Review>;
  findByListing(listingId: string): Promise<Review[]>;
}
