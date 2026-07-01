import { Component, inject, OnInit } from '@angular/core';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { BookingCardComponent } from '../components/booking-card.component';
import { ApiService } from '../services/api.service';
import { Booking } from '../models/booking';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [BookingCardComponent, NgFor, NgIf, NgClass],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-8">Bookings</h1>
      <div class="flex gap-4 mb-8 border-b">
        <button (click)="tab = 'trips'" class="pb-3 text-sm font-semibold transition"
                [class.text-airbnb-coral]="tab === 'trips'" [class.border-b-2]="tab === 'trips'" [class.border-airbnb-coral]="tab === 'trips'" [class.text-gray-500]="tab !== 'trips'">Trips</button>
        <button (click)="tab = 'hosting'" class="pb-3 text-sm font-semibold transition"
                [class.text-airbnb-coral]="tab === 'hosting'" [class.border-b-2]="tab === 'hosting'" [class.border-airbnb-coral]="tab === 'hosting'" [class.text-gray-500]="tab !== 'hosting'">Hosting</button>
      </div>
      <div *ngIf="tab === 'trips'">
        <div *ngIf="guestBookings.length === 0" class="text-center py-20 text-gray-400">No trips booked yet</div>
        <div class="space-y-4">
          <app-booking-card *ngFor="let b of guestBookings" [booking]="b"></app-booking-card>
        </div>
      </div>
      <div *ngIf="tab === 'hosting'">
        <div *ngIf="hostBookings.length === 0" class="text-center py-20 text-gray-400">No bookings yet</div>
        <div class="space-y-4">
          <app-booking-card *ngFor="let b of hostBookings" [booking]="b"></app-booking-card>
        </div>
      </div>
    </div>
  `,
})
export class BookingsComponent implements OnInit {
  private api = inject(ApiService);
  tab: 'trips' | 'hosting' = 'trips';
  guestBookings: Booking[] = [];
  hostBookings: Booking[] = [];

  ngOnInit() {
    this.api.getGuestBookings().subscribe({ next: (data) => { this.guestBookings = data; } });
    this.api.getHostBookings().subscribe({ next: (data) => { this.hostBookings = data; } });
  }
}
