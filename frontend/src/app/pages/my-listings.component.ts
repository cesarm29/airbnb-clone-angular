import { Component, inject, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ListingCardComponent } from '../components/listing-card.component';
import { ApiService } from '../services/api.service';
import { Listing } from '../models/listing';

@Component({
  selector: 'app-my-listings',
  standalone: true,
  imports: [ListingCardComponent, NgFor, NgIf],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-8">My Listings</h1>
      <div *ngIf="listings.length === 0" class="text-center py-20 text-gray-400">
        <p class="text-lg">No listings yet</p>
        <p class="text-sm mt-2">Create your first listing to start hosting</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <app-listing-card *ngFor="let listing of listings" [listing]="listing"></app-listing-card>
      </div>
    </div>
  `,
})
export class MyListingsComponent implements OnInit {
  private api = inject(ApiService);
  listings: Listing[] = [];

  ngOnInit() {
    this.api.getHostListings('').subscribe({
      next: (data) => { this.listings = data; },
    });
  }
}
