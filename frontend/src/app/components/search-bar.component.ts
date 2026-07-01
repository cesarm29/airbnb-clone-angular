import { Component, Output, EventEmitter, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="flex flex-col md:flex-row items-center gap-2 bg-white rounded-full shadow-md border border-gray-200 p-2">
      <div class="flex-1 w-full">
        <input [(ngModel)]="city" placeholder="Where are you going?" class="w-full px-4 py-3 rounded-full text-sm outline-none bg-transparent" />
      </div>
      <div class="w-full md:w-32">
        <input type="date" [(ngModel)]="checkIn" placeholder="Check in" class="w-full px-4 py-3 text-sm outline-none bg-transparent border-t md:border-t-0 md:border-l border-gray-200" />
      </div>
      <div class="w-full md:w-32">
        <input type="date" [(ngModel)]="checkOut" placeholder="Check out" class="w-full px-4 py-3 text-sm outline-none bg-transparent border-t md:border-t-0 md:border-l border-gray-200" />
      </div>
      <div class="w-full md:w-28">
        <input type="number" [(ngModel)]="guests" min="1" placeholder="Guests" class="w-full px-4 py-3 text-sm outline-none bg-transparent border-t md:border-t-0 md:border-l border-gray-200" />
      </div>
      <button (click)="search()" class="bg-airbnb-coral hover:bg-airbnb-coral-dark text-white px-6 py-3 rounded-full text-sm font-semibold transition w-full md:w-auto">
        <svg class="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        Search
      </button>
    </div>
  `,
})
export class SearchBarComponent {
  @Input() city = '';
  @Input() checkIn = '';
  @Input() checkOut = '';
  @Input() guests: number | null = null;
  @Output() searchEvent = new EventEmitter<{ city: string; checkIn: string; checkOut: string; guests: number | null }>();

  search() {
    this.searchEvent.emit({ city: this.city, checkIn: this.checkIn, checkOut: this.checkOut, guests: this.guests });
  }
}
