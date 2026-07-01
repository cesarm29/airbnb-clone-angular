import { IReviewService } from '../ports/inbound/IReviewService';
import { IReviewRepository } from '../ports/outbound/IReviewRepository';
import { Review, ReviewCreateInput } from '../domain/entities/Review';
import { BadRequestError } from '../domain/exceptions/AppError';

export class ReviewService implements IReviewService {
  constructor(private reviewRepository: IReviewRepository) {}

  async create(input: ReviewCreateInput): Promise<Review> {
    if (input.rating < 1 || input.rating > 5) {
      throw new BadRequestError('Rating must be between 1 and 5');
    }
    return this.reviewRepository.create(input);
  }

  async findByListing(listingId: string): Promise<Review[]> {
    return this.reviewRepository.findByListing(listingId);
  }
}
