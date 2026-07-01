import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgFor, NgIf, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReviewCardComponent } from '../components/review-card.component';
import { ApiService } from '../services/api.service';
import { Listing } from '../models/listing';
import { Review } from '../models/review';
import { showAlert } from '../components/alert.component';

@Component({
  selector: 'app-listing-detail',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, CurrencyPipe, DatePipe, ReviewCardComponent, RouterLink],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8" *ngIf="listing">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2">
          <div class="aspect-video rounded-2xl overflow-hidden bg-gray-100 mb-6">
            <img [src]="listing.images?.[0] || 'https://via.placeholder.com/800x450?text=No+Image'" class="w-full h-full object-cover" />
          </div>
          <div class="flex items-center gap-3 mb-4">
            <img [src]="'https://via.placeholder.com/48x48?text=H'" class="w-12 h-12 rounded-full object-cover" />
            <div>
              <p class="font-semibold">Host</p>
              <p class="text-sm text-gray-500">{{ listing.city }}, {{ listing.state }}, {{ listing.country }}</p>
            </div>
          </div>
          <h1 class="text-2xl font-bold mb-2">{{ listing.title }}</h1>
          <p class="text-gray-600 mb-6">{{ listing.description }}</p>
          <div class="flex flex-wrap gap-2 mb-6">
            <span *ngFor="let amenity of listing.amenities" class="px-3 py-1 bg-gray-100 rounded-full text-xs">{{ amenity }}</span>
          </div>
          <div class="border-t pt-6 mb-6">
            <p class="text-sm text-gray-500 mb-2">{{ listing.bedrooms }} bedrooms &middot; {{ listing.beds }} beds &middot; {{ listing.bathrooms }} bathrooms &middot; {{ listing.maxGuests }} guests max</p>
          </div>
          <div class="border-t pt-6" *ngIf="reviews.length > 0">
            <h2 class="text-xl font-bold mb-4">Reviews</h2>
            <div class="space-y-4">
              <app-review-card *ngFor="let review of reviews" [review]="review"></app-review-card>
            </div>
          </div>
        </div>
        <div class="lg:col-span-1">
          <div class="sticky top-24 border border-gray-200 rounded-2xl p-6 shadow-sm">
            <p class="text-2xl font-bold mb-4">${{ listing.pricePerNight }} <span class="text-base font-normal text-gray-500">night</span></p>
            <div class="space-y-3 mb-4">
              <div>
                <input type="date" [(ngModel)]="checkIn" placeholder="Check in" class="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none" />
              </div>
              <div>
                <input type="date" [(ngModel)]="checkOut" placeholder="Check out" class="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none" />
              </div>
              <div>
                <input type="number" [(ngModel)]="guests" min="1" placeholder="Guests" class="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none" />
              </div>
            </div>
            <div *ngIf="totalPrice > 0" class="border-t pt-4 mb-4 text-sm space-y-2">
              <div class="flex justify-between"><span>${{ listing.pricePerNight }} x {{ nights }} nights</span><span>${{ totalPrice }}</span></div>
              <div class="flex justify-between font-bold border-t pt-2"><span>Total</span><span>${{ totalPrice }}</span></div>
            </div>
            <button (click)="reserve()" class="w-full bg-airbnb-coral hover:bg-airbnb-coral-dark text-white py-3 rounded-xl font-semibold transition">Reserve</button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ListingDetailComponent implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  listing: Listing | null = null;
  reviews: Review[] = [];
  checkIn = '';
  checkOut = '';
  guests = 1;

  get nights(): number {
    if (!this.checkIn || !this.checkOut) return 0;
    const diff = new Date(this.checkOut).getTime() - new Date(this.checkIn).getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  get totalPrice(): number {
    return this.listing ? this.nights * this.listing.pricePerNight : 0;
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.api.getListing(id).subscribe({
      next: (data) => { this.listing = data; },
      error: () => showAlert('Listing not found', 'error'),
    });
    this.api.getListingReviews(id).subscribe({
      next: (data) => { this.reviews = data; },
    });
  }

  reserve() {
    if (!this.listing || !this.checkIn || !this.checkOut) {
      showAlert('Please fill in dates', 'error');
      return;
    }
    this.api.createBooking({
      listingId: this.listing.id,
      checkIn: this.checkIn,
      checkOut: this.checkOut,
      guests: this.guests,
      totalPrice: this.totalPrice,
    }).subscribe({
      next: () => {
        showAlert('Booking confirmed!', 'success');
        this.router.navigate(['/bookings']);
      },
      error: (err) => showAlert(err.error?.error || 'Booking failed', 'error'),
    });
  }
}
