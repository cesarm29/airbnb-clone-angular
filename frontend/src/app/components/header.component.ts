import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf, FormsModule],
  template: `
    <header class="border-b border-gray-200 bg-white sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <a routerLink="/" class="text-airbnb-coral text-2xl font-bold tracking-tight">airbnb</a>
        <div class="hidden md:flex items-center gap-3">
          <a routerLink="/create-listing" class="text-sm font-medium text-gray-700 hover:text-airbnb-coral px-3 py-2 rounded-full hover:bg-gray-50">Airbnb your home</a>
          <a routerLink="/bookings" class="text-sm font-medium text-gray-700 hover:text-airbnb-coral px-3 py-2 rounded-full hover:bg-gray-50">Bookings</a>
          <a routerLink="/profile" class="text-sm font-medium text-gray-700 hover:text-airbnb-coral px-3 py-2 rounded-full hover:bg-gray-50">Profile</a>
          <ng-container *ngIf="!getToken()">
            <a routerLink="/login" class="text-sm font-semibold text-white bg-airbnb-coral hover:bg-airbnb-coral-dark px-4 py-2 rounded-full transition">Log in</a>
          </ng-container>
          <ng-container *ngIf="getToken()">
            <button (click)="logout()" class="text-sm font-medium text-gray-700 hover:text-airbnb-coral px-3 py-2">Log out</button>
          </ng-container>
        </div>
        <button class="md:hidden p-2" (click)="mobileMenu = !mobileMenu">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
      <div *ngIf="mobileMenu" class="md:hidden border-t bg-white px-4 py-4 space-y-3">
        <a routerLink="/create-listing" class="block text-sm font-medium py-2">Airbnb your home</a>
        <a routerLink="/bookings" class="block text-sm font-medium py-2">Bookings</a>
        <a routerLink="/profile" class="block text-sm font-medium py-2">Profile</a>
        <ng-container *ngIf="!getToken()">
          <a routerLink="/login" class="block text-sm font-semibold text-airbnb-coral py-2">Log in</a>
        </ng-container>
        <ng-container *ngIf="getToken()">
          <button (click)="logout()" class="block text-sm font-medium py-2">Log out</button>
        </ng-container>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  private router = inject(Router);
  mobileMenu = false;

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }
}
