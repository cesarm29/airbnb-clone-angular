import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { showAlert } from '../components/alert.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center px-4">
      <div class="w-full max-w-md">
        <h1 class="text-3xl font-semibold text-center mb-8">Welcome back</h1>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          <div>
            <input formControlName="email" type="email" placeholder="Email" class="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black transition text-sm" />
          </div>
          <div>
            <input formControlName="password" type="password" placeholder="Password" class="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black transition text-sm" />
          </div>
          <button type="submit" class="w-full bg-airbnb-coral hover:bg-airbnb-coral-dark text-white py-3 rounded-xl font-semibold transition">Log in</button>
        </form>
        <p class="text-center mt-6 text-sm text-gray-500">Don't have an account? <a routerLink="/register" class="text-airbnb-coral underline font-medium">Sign up</a></p>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  onSubmit() {
    if (this.form.invalid) return;
    this.api.login(this.form.getRawValue()).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        showAlert('Logged in successfully', 'success');
        this.router.navigate(['/']);
      },
      error: (err) => showAlert(err.error?.error || 'Login failed', 'error'),
    });
  }
}
