import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgFor } from '@angular/common';
import { SearchBarComponent } from '../components/search-bar.component';
import { ListingCardComponent } from '../components/listing-card.component';
import { ApiService } from '../services/api.service';
import { Listing } from '../models/listing';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SearchBarComponent, ListingCardComponent, NgFor],
  template: `
    <div>
      <div class="relative bg-gradient-to-br from-gray-900 to-gray-700 text-white py-20 px-4">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="text-5xl md:text-6xl font-bold mb-6">Go anywhere,<br>live anywhere</h1>
          <p class="text-lg mb-8 text-gray-200">Discover unique homes and experiences around the world.</p>
          <app-search-bar (searchEvent)="onSearch($event)"></app-search-bar>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 py-16">
        <h2 class="text-2xl font-bold mb-2">Live anywhere</h2>
        <p class="text-gray-500 mb-8">Featured listings from around the world.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <app-listing-card *ngFor="let listing of listings" [listing]="listing"></app-listing-card>
        </div>
      </div>
    </div>
  `,
})
export class HomeComponent implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);
  listings: Listing[] = [];

  ngOnInit() {
    this.api.searchListings({ limit: 8 }).subscribe({
      next: (data) => { this.listings = data; },
    });
  }

  onSearch(params: { city: string; checkIn: string; checkOut: string; guests: number | null }) {
    const queryParams: any = {};
    if (params.city) queryParams.city = params.city;
    if (params.checkIn) queryParams.checkIn = params.checkIn;
    if (params.checkOut) queryParams.checkOut = params.checkOut;
    if (params.guests) queryParams.guests = params.guests;
    this.router.navigate(['/search'], { queryParams });
  }
}
