import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12">
      <div class="w-full max-w-sm fade-up">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="w-12 h-12 rounded-2xl bg-linear-to-br from-sky-400 to-indigo-600 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-sky-500/25">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <p class="text-xs font-black tracking-widest text-sky-500 uppercase mb-1">Fluxis</p>
          <h1 class="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Welcome back</h1>
          <p class="mt-2 text-sm text-gray-500 dark:text-zinc-500">Continue your conversations in real time</p>
        </div>

        <!-- Card -->
        <div class="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-8">
          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-zinc-300 mb-1.5">Email</label>
              <input formControlName="email" type="email" autocomplete="email"
                placeholder="you@example.com"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all text-sm" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 dark:text-zinc-300 mb-1.5">Password</label>
              <input formControlName="password" type="password" autocomplete="current-password"
                placeholder="••••••••"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all text-sm" />
            </div>

            @if (errorMsg) {
              <p class="text-sm text-red-600 dark:text-red-400 font-medium">{{ errorMsg }}</p>
            }

            <button type="submit" [disabled]="form.invalid || loading"
              class="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-black font-bold text-[15px] hover:bg-gray-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed mt-1">
              @if (loading) {
                <span class="w-4 h-4 rounded-full border-2 border-white/30 dark:border-black/30 border-t-white dark:border-t-black animate-spin"></span>
                Signing in...
              } @else {
                Sign in
              }
            </button>
          </form>
        </div>

        <p class="text-center text-sm text-gray-500 dark:text-zinc-500 mt-6">
          Don't have an account?&#32;
          <a routerLink="/register" class="font-bold text-sky-500 hover:text-sky-400 transition-colors">Sign up</a>
        </p>
      </div>
    </div>
  `,
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private notification: NotificationService
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMsg = '';

    this.authService.login(this.form.value).subscribe({
      next: () => {
        this.notification.success('Welcome back!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        const msg = err?.error?.error || err?.error || 'Invalid email or password.';
        this.errorMsg = typeof msg === 'string' ? msg : 'Invalid email or password.';
      },
    });
  }
}
