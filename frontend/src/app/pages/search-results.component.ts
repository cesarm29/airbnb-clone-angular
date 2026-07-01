import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ListingCardComponent } from '../components/listing-card.component';
import { ApiService } from '../services/api.service';
import { Listing } from '../models/listing';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [ListingCardComponent, NgFor, NgIf, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row gap-8">
        <div class="md:w-64 shrink-0">
          <h3 class="font-semibold mb-4">Filters</h3>
          <div class="space-y-4">
            <div>
              <label class="text-sm font-medium">Min Price</label>
              <input type="number" [(ngModel)]="minPrice" placeholder="$0" class="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none" />
            </div>
            <div>
              <label class="text-sm font-medium">Max Price</label>
              <input type="number" [(ngModel)]="maxPrice" placeholder="$1000" class="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none" />
            </div>
            <div>
              <label class="text-sm font-medium">Property Type</label>
              <select [(ngModel)]="propertyType" class="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none">
                <option value="">All</option>
                <option value="APARTMENT">Apartment</option>
                <option value="HOUSE">House</option>
                <option value="CONDO">Condo</option>
                <option value="VILLA">Villa</option>
                <option value="CABIN">Cabin</option>
                <option value="TREEHOUSE">Treehouse</option>
                <option value="BOAT">Boat</option>
              </select>
            </div>
            <button (click)="applyFilters()" class="w-full bg-airbnb-coral text-white py-2 rounded-xl text-sm font-semibold hover:bg-airbnb-coral-dark transition">Apply Filters</button>
          </div>
        </div>
        <div class="flex-1">
          <p class="text-sm text-gray-500 mb-4">{{ listings.length }} results found</p>
          <div *ngIf="listings.length === 0" class="text-center py-20 text-gray-400">
            <p class="text-lg">No listings found</p>
            <p class="text-sm mt-2">Try adjusting your search filters</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <app-listing-card *ngFor="let listing of listings" [listing]="listing"></app-listing-card>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SearchResultsComponent implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  listings: Listing[] = [];
  minPrice: number | null = null;
  maxPrice: number | null = null;
  propertyType = '';

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.api.searchListings({
        city: params['city'],
        checkIn: params['checkIn'],
        checkOut: params['checkOut'],
        guests: params['guests'] ? parseInt(params['guests']) : undefined,
        minPrice: this.minPrice || undefined,
        maxPrice: this.maxPrice || undefined,
        propertyType: this.propertyType || undefined,
      }).subscribe({
        next: (data) => { this.listings = data; },
      });
    });
  }

  applyFilters() {
    const queryParams = { ...this.route.snapshot.queryParams };
    if (this.minPrice) queryParams['minPrice'] = this.minPrice;
    if (this.maxPrice) queryParams['maxPrice'] = this.maxPrice;
    if (this.propertyType) queryParams['propertyType'] = this.propertyType;
    this.router.navigate(['/search'], { queryParams });
  }
}
