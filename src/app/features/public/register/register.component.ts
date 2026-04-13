import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-register',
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
          <h1 class="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Create your account</h1>
          <p class="mt-2 text-sm text-gray-500 dark:text-zinc-500">Set up your profile and start connecting</p>
        </div>

        <!-- Card -->
        <div class="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-8">
          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-3.5">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold text-gray-700 dark:text-zinc-300 mb-1">First name</label>
                <input formControlName="firstName" type="text" autocomplete="given-name"
                  placeholder="Jane"
                  class="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold text-gray-700 dark:text-zinc-300 mb-1">Last name</label>
                <input formControlName="lastName" type="text" autocomplete="family-name"
                  placeholder="Doe"
                  class="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all text-sm" />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-700 dark:text-zinc-300 mb-1">Username</label>
              <input formControlName="username" type="text" autocomplete="username"
                placeholder="janedoe"
                class="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all text-sm" />
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-700 dark:text-zinc-300 mb-1">Email</label>
              <input formControlName="email" type="email" autocomplete="email"
                placeholder="jane@example.com"
                class="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all text-sm" />
            </div>

            <div>
              <label class="block text-xs font-semibold text-gray-700 dark:text-zinc-300 mb-1">Password</label>
              <input formControlName="password" type="password" autocomplete="new-password"
                placeholder="Min. 6 characters"
                class="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-zinc-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all text-sm" />
            </div>

            @if (errorMsg) {
              <p class="text-sm text-red-600 dark:text-red-400 font-medium">{{ errorMsg }}</p>
            }

            <button type="submit" [disabled]="form.invalid || loading"
              class="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-black font-bold text-[15px] hover:bg-gray-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed mt-1">
              @if (loading) {
                <span class="w-4 h-4 rounded-full border-2 border-white/30 dark:border-black/30 border-t-white dark:border-t-black animate-spin"></span>
                Creating account...
              } @else {
                Sign up
              }
            </button>
          </form>
        </div>

        <p class="text-center text-sm text-gray-500 dark:text-zinc-500 mt-6">
          Already have an account?&#32;
          <a routerLink="/login" class="font-bold text-sky-500 hover:text-sky-400 transition-colors">Sign in</a>
        </p>
      </div>
    </div>
  `,
})
export class RegisterComponent {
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
      firstName: ['', Validators.required],
      lastName:  ['', Validators.required],
      username:  ['', Validators.required],
      email:     ['', [Validators.required, Validators.email]],
      password:  ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMsg = '';

    const { firstName, lastName, username, email, password } = this.form.value;
    const payload = { account: { email, password, username }, firstName, lastName };

    this.authService.register(payload).subscribe({
      next: () => {
        this.notification.success('Account created! Welcome aboard.');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        const raw = err?.error?.error || err?.error || '';
        this.errorMsg = typeof raw === 'string' && raw ? raw : 'Registration failed. Please try again.';
      },
    });
  }
}
