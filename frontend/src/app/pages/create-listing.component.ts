import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { showAlert } from '../components/alert.component';

@Component({
  selector: 'app-create-listing',
  standalone: true,
  imports: [ReactiveFormsModule, NgFor, NgIf],
  template: `
    <div class="max-w-2xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-8">Create your listing</h1>
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6">
        <div>
          <label class="block text-sm font-medium mb-1">Photos (URLs)</label>
          <div formArrayName="images" class="space-y-2">
            <div *ngFor="let img of images.controls; let i = index" class="flex gap-2">
              <input [formControlName]="i" type="text" placeholder="Image URL" class="flex-1 px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none" />
              <button type="button" (click)="removeImage(i)" class="text-red-500 text-sm">Remove</button>
            </div>
          </div>
          <button type="button" (click)="addImage()" class="mt-2 text-sm text-airbnb-coral font-medium">+ Add photo</button>
        </div>
        <div>
          <input formControlName="title" type="text" placeholder="Title" class="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
        </div>
        <div>
          <textarea formControlName="description" placeholder="Description" rows="4" class="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm resize-none"></textarea>
        </div>
        <div class="grid grid-cols-3 gap-3">
          <input formControlName="city" type="text" placeholder="City" class="px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
          <input formControlName="state" type="text" placeholder="State" class="px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
          <input formControlName="country" type="text" placeholder="Country" class="px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
        </div>
        <div>
          <input formControlName="pricePerNight" type="number" placeholder="Price per night" min="1" class="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
        </div>
        <div class="grid grid-cols-4 gap-3">
          <input formControlName="bedrooms" type="number" placeholder="Bedrooms" min="0" class="px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
          <input formControlName="beds" type="number" placeholder="Beds" min="0" class="px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
          <input formControlName="bathrooms" type="number" placeholder="Bathrooms" min="0" class="px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
          <input formControlName="maxGuests" type="number" placeholder="Max guests" min="1" class="px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black text-sm" />
        </div>
        <div>
          <label class="block text-sm font-medium mb-2">Amenities</label>
          <div class="flex flex-wrap gap-2">
            <label *ngFor="let amenity of amenityOptions" class="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-xl text-sm cursor-pointer hover:border-black transition"
                   [class.bg-airbnb-coral]="selectedAmenities.includes(amenity)" [class.text-white]="selectedAmenities.includes(amenity)" [class.border-airbnb-coral]="selectedAmenities.includes(amenity)">
              <input type="checkbox" [value]="amenity" (change)="toggleAmenity(amenity)" class="hidden" />
              {{ amenity }}
            </label>
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium mb-1">Property Type</label>
          <select formControlName="propertyType" class="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm outline-none">
            <option value="">Select type</option>
            <option *ngFor="let type of propertyTypes" [value]="type">{{ type }}</option>
          </select>
        </div>
        <button type="submit" class="w-full bg-airbnb-coral hover:bg-airbnb-coral-dark text-white py-3 rounded-xl font-semibold transition">Create Listing</button>
      </form>
    </div>
  `,
})
export class CreateListingComponent {
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private router = inject(Router);

  propertyTypes = ['APARTMENT', 'HOUSE', 'CONDO', 'VILLA', 'CABIN', 'TREEHOUSE', 'BOAT'];
  amenityOptions = ['Wifi', 'Kitchen', 'Parking', 'AC', 'Heating', 'Washer', 'Dryer', 'TV', 'Pool', 'Hot tub', 'Gym', 'Pets allowed', 'Smoking allowed'];

  form = this.fb.nonNullable.group({
    images: this.fb.array<string>([]),
    title: ['', Validators.required],
    description: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    country: ['', Validators.required],
    pricePerNight: [0, [Validators.required, Validators.min(1)]],
    bedrooms: [0, [Validators.required, Validators.min(0)]],
    beds: [0, [Validators.required, Validators.min(0)]],
    bathrooms: [0, [Validators.required, Validators.min(0)]],
    maxGuests: [1, [Validators.required, Validators.min(1)]],
    propertyType: ['', Validators.required],
  });

  selectedAmenities: string[] = [];

  get images() { return this.form.controls.images; }

  addImage() { this.images.push(this.fb.control('')); }

  removeImage(index: number) { this.images.removeAt(index); }

  toggleAmenity(amenity: string) {
    const idx = this.selectedAmenities.indexOf(amenity);
    if (idx >= 0) this.selectedAmenities.splice(idx, 1);
    else this.selectedAmenities.push(amenity);
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.api.createListing({
      ...this.form.getRawValue(),
      amenities: this.selectedAmenities,
      lat: 0,
      lng: 0,
    }).subscribe({
      next: () => {
        showAlert('Listing created!', 'success');
        this.router.navigate(['/my-listings']);
      },
      error: (err) => showAlert(err.error?.error || 'Failed to create listing', 'error'),
    });
  }
}
