import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf, NgClass } from '@angular/common';
import { Listing } from '../models/listing';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-listing-card',
  standalone: true,
  imports: [RouterLink, NgIf, NgClass],
  template: `
    <div class="group cursor-pointer">
      <div class="relative aspect-square rounded-2xl overflow-hidden mb-3 bg-gray-100">
        <a [routerLink]="['/listings', listing.id]">
          <img [src]="listing.images?.[0] || 'https://via.placeholder.com/400x300?text=No+Image'" [alt]="listing.title" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
        </a>
        <button (click)="toggleFavorite($event)" class="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white shadow-md transition">
          <svg class="w-5 h-5" [class.text-red-500]="isFavorited" [class.text-gray-600]="!isFavorited" fill="currentColor" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>
      <a [routerLink]="['/listings', listing.id]" class="block">
        <div class="flex justify-between items-start">
          <h3 class="font-semibold text-sm truncate">{{ listing.title }}</h3>
          <div class="flex items-center gap-1 text-sm shrink-0 ml-2">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            <span>{{ listing.rating || 'New' }}</span>
          </div>
        </div>
        <p class="text-gray-500 text-sm truncate">{{ listing.city }}, {{ listing.state }}</p>
        <p class="text-sm mt-1"><span class="font-semibold">${{ listing.pricePerNight }}</span> night</p>
      </a>
    </div>
  `,
})
export class ListingCardComponent {
  @Input() listing!: Listing;
  @Input() isFavorited = false;
  private api = inject(ApiService);

  toggleFavorite(event: MouseEvent) {
    event.stopPropagation();
    event.preventDefault();
    this.api.toggleFavorite(this.listing.id).subscribe(res => {
      this.isFavorited = res.favorited;
    });
  }
}
