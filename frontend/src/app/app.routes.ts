import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { LoginComponent } from './pages/login.component';
import { RegisterComponent } from './pages/register.component';
import { SearchResultsComponent } from './pages/search-results.component';
import { ListingDetailComponent } from './pages/listing-detail.component';
import { CreateListingComponent } from './pages/create-listing.component';
import { MyListingsComponent } from './pages/my-listings.component';
import { BookingsComponent } from './pages/bookings.component';
import { ProfileComponent } from './pages/profile.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'search', component: SearchResultsComponent },
  { path: 'listings/:id', component: ListingDetailComponent },
  { path: 'create-listing', component: CreateListingComponent },
  { path: 'my-listings', component: MyListingsComponent },
  { path: 'bookings', component: BookingsComponent },
  { path: 'profile', component: ProfileComponent },
];
