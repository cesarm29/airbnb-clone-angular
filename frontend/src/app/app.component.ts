import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header.component';
import { AlertComponent } from './components/alert.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, AlertComponent],
  template: `
    <app-header></app-header>
    <app-alert></app-alert>
    <main class="min-h-screen bg-white">
      <router-outlet></router-outlet>
    </main>
  `,
})
export class AppComponent {}
