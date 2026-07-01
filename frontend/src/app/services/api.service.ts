import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest, RegisterRequest, LoginResponse, User } from '../models/user';
import { Listing, ListingCreateInput, ListingUpdateInput } from '../models/listing';
import { Booking, BookingCreateInput } from '../models/booking';
import { Review, ReviewCreateInput } from '../models/review';
import { Favorite } from '../models/favorite';
import { SearchParams } from '../models/search-params';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private api = '/api';

  constructor(private http: HttpClient) {}

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/auth/login`, data);
  }

  register(data: RegisterRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/auth/register`, data);
  }

  getMe(): Observable<User> {
    return this.http.get<User>(`${this.api}/auth/me`);
  }

  searchListings(params: SearchParams): Observable<Listing[]> {
    const queryParams: any = {};
    if (params.city) queryParams.city = params.city;
    if (params.checkIn) queryParams.checkIn = params.checkIn;
    if (params.checkOut) queryParams.checkOut = params.checkOut;
    if (params.guests) queryParams.guests = params.guests;
    if (params.minPrice !== undefined) queryParams.minPrice = params.minPrice;
    if (params.maxPrice !== undefined) queryParams.maxPrice = params.maxPrice;
    if (params.propertyType) queryParams.propertyType = params.propertyType;
    if (params.limit) queryParams.limit = params.limit;
    if (params.offset) queryParams.offset = params.offset;
    return this.http.get<Listing[]>(`${this.api}/listings/search`, { params: queryParams });
  }

  getListing(id: string): Observable<Listing> {
    return this.http.get<Listing>(`${this.api}/listings/${id}`);
  }

  createListing(data: ListingCreateInput): Observable<Listing> {
    return this.http.post<Listing>(`${this.api}/listings`, data);
  }

  updateListing(id: string, data: ListingUpdateInput): Observable<Listing> {
    return this.http.put<Listing>(`${this.api}/listings/${id}`, data);
  }

  deleteListing(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/listings/${id}`);
  }

  getHostListings(hostId: string): Observable<Listing[]> {
    return this.http.get<Listing[]>(`${this.api}/listings/my-listings`);
  }

  createBooking(data: BookingCreateInput): Observable<Booking> {
    return this.http.post<Booking>(`${this.api}/bookings`, data);
  }

  getGuestBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.api}/bookings/guest`);
  }

  getHostBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.api}/bookings/host`);
  }

  cancelBooking(id: string): Observable<Booking> {
    return this.http.put<Booking>(`${this.api}/bookings/${id}/cancel`, {});
  }

  createReview(listingId: string, rating: number, comment: string): Observable<Review> {
    return this.http.post<Review>(`${this.api}/reviews`, { listingId, rating, comment });
  }

  getListingReviews(listingId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.api}/reviews/listing/${listingId}`);
  }

  toggleFavorite(listingId: string): Observable<{ favorited: boolean }> {
    return this.http.post<{ favorited: boolean }>(`${this.api}/favorites/${listingId}/toggle`, {});
  }

  getFavorites(): Observable<Favorite[]> {
    return this.http.get<Favorite[]>(`${this.api}/favorites`);
  }

  checkFavorite(listingId: string): Observable<{ favorited: boolean }> {
    return this.http.get<{ favorited: boolean }>(`${this.api}/favorites/${listingId}/check`);
  }
}
