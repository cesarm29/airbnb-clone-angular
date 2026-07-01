import { Component, Input } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { Booking } from '../models/booking';

@Component({
  selector: 'app-booking-card',
  standalone: true,
  imports: [NgIf, NgClass],
  template: `
    <div class="flex flex-col sm:flex-row gap-4 p-4 border border-gray-200 rounded-2xl hover:shadow-md transition">
      <img [src]="booking.listingImage || 'https://via.placeholder.com/200x150?text=No+Image'" class="w-full sm:w-40 h-32 object-cover rounded-xl" />
      <div class="flex-1">
        <h3 class="font-semibold">{{ booking.listingTitle || 'Listing' }}</h3>
        <p class="text-sm text-gray-500">{{ booking.checkIn | date }} - {{ booking.checkOut | date }}</p>
        <span class="inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold"
              [class.bg-yellow-100]="booking.status === 'PENDING'"
              [class.bg-green-100]="booking.status === 'CONFIRMED'"
              [class.bg-red-100]="booking.status === 'CANCELED'"
              [class.bg-blue-100]="booking.status === 'COMPLETED'">
          {{ booking.status }}
        </span>
        <p class="mt-2 font-semibold text-sm">${{ booking.totalPrice }} total</p>
      </div>
    </div>
  `,
})
export class BookingCardComponent {
  @Input() booking!: Booking;
}
