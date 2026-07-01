import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { showAlert } from '../components/alert.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center px-4">
      <div class="w-full max-w-md">
        <h1 class="text-3xl font-semibold text-center mb-8">Sign up</h1>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
          <div>
            <input formControlName="name" type="text" placeholder="Name" class="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black transition text-sm" />
          </div>
          <div>
            <input formControlName="email" type="email" placeholder="Email" class="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black transition text-sm" />
          </div>
          <div>
            <input formControlName="password" type="password" placeholder="Password" class="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-black transition text-sm" />
          </div>
          <button type="submit" class="w-full bg-airbnb-coral hover:bg-airbnb-coral-dark text-white py-3 rounded-xl font-semibold transition">Sign up</button>
        </form>
        <p class="text-center mt-6 text-sm text-gray-500">Already have an account? <a routerLink="/login" class="text-airbnb-coral underline font-medium">Log in</a></p>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit() {
    if (this.form.invalid) return;
    this.api.register(this.form.getRawValue()).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        showAlert('Account created!', 'success');
        this.router.navigate(['/']);
      },
      error: (err) => showAlert(err.error?.error || 'Registration failed', 'error'),
    });
  }
}
