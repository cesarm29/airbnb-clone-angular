import { Component, inject, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { User } from '../models/user';
import { showAlert } from '../components/alert.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [NgIf],
  template: `
    <div class="max-w-2xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-8">Profile</h1>
      <div *ngIf="user" class="border border-gray-200 rounded-2xl p-6">
        <div class="flex items-center gap-4 mb-6">
          <img [src]="user.imageUrl || 'https://via.placeholder.com/80x80?text=U'" class="w-20 h-20 rounded-full object-cover" />
          <div>
            <h2 class="text-xl font-semibold">{{ user.name }}</h2>
            <p class="text-sm text-gray-500">{{ user.email }}</p>
          </div>
        </div>
        <label class="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer">
          <div>
            <p class="font-semibold text-sm">Switch to hosting</p>
            <p class="text-xs text-gray-500">Create and manage listings</p>
          </div>
          <div (click)="toggleHost($event)" class="relative w-11 h-6 rounded-full transition cursor-pointer"
               [class.bg-airbnb-coral]="user.isHost" [class.bg-gray-300]="!user.isHost">
            <div class="absolute w-5 h-5 bg-white rounded-full shadow top-0.5 transition"
                 [class.left-[22px]]="user.isHost" [class.left-[2px]]="!user.isHost"></div>
          </div>
        </label>
      </div>
    </div>
  `,
})
export class ProfileComponent implements OnInit {
  private api = inject(ApiService);
  user: User | null = null;

  ngOnInit() {
    this.api.getMe().subscribe({
      next: (data) => {
        const stored = localStorage.getItem('user');
        if (stored) {
          const u = JSON.parse(stored);
          this.user = { ...data, name: u.name, imageUrl: u.imageUrl };
        } else {
          this.user = { ...data, name: 'User', imageUrl: null };
        }
      },
      error: () => {
        showAlert('Please log in', 'error');
      },
    });
  }

  toggleHost(event: MouseEvent) {
    event.stopPropagation();
    if (this.user) {
      this.user.isHost = !this.user.isHost;
      localStorage.setItem('user', JSON.stringify(this.user));
      showAlert(this.user.isHost ? 'Hosting mode enabled' : 'Hosting mode disabled', 'success');
    }
  }
}
