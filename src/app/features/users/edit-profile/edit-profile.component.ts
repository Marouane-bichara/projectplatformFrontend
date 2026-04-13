import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { UserApiService } from '../../../core/services/user-api.service';
import { NotificationService } from '../../../core/services/notification.service';
import { UserResponseDTO } from '../../../core/models/user-response.model';
import { CommonModule } from '@angular/common';

const URL_PATTERN = /^(https?:\/\/)?([\w\-])+\.{1}([a-zA-Z]{2,63})([/\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/;

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <div class="h-[calc(100vh-80px)] overflow-y-auto">
      <div class="max-w-2xl mx-auto">
      <!-- Sticky header -->
      <div class="sticky top-0 z-10 flex items-center justify-between px-4 h-14 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div class="flex items-center gap-4">
          <button (click)="cancel()" class="p-1.5 -ml-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors">
            <svg class="w-5 h-5 text-gray-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          </button>
          <h1 class="text-xl font-extrabold text-gray-900 dark:text-white">Edit profile</h1>
        </div>
        <button type="submit" form="editForm" [disabled]="saving"
          class="px-4 py-1.5 text-sm font-bold bg-gray-900 dark:bg-white text-white dark:text-black rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer">
          {{ saving ? 'Saving...' : 'Save' }}
        </button>
      </div>

      @if (loading) {
        <div class="flex items-center justify-center h-64">
          <svg class="animate-spin h-5 w-5 text-sky-500" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
        </div>
      }

      @if (!loading && form) {
        <form [formGroup]="form" (ngSubmit)="onSubmit()" id="editForm">
          <!-- Personal Info -->
          <div class="border-b border-gray-200 dark:border-gray-800 px-4 py-4 space-y-4">
            <h2 class="text-sm font-extrabold text-gray-900 dark:text-white">Personal Information</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">First Name</label>
                <input formControlName="firstName" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm" />
                @if (getFieldError('firstName')) {
                  <p class="text-xs text-red-500 mt-1">{{ getFieldError('firstName') }}</p>
                }
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Last Name</label>
                <input formControlName="lastName" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm" />
                @if (getFieldError('lastName')) {
                  <p class="text-xs text-red-500 mt-1">{{ getFieldError('lastName') }}</p>
                }
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Bio</label>
              <textarea formControlName="bio" rows="3"
                class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm resize-none"
                placeholder="Tell us about yourself..."></textarea>
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Location</label>
              <input formControlName="location" type="text"
                class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm"
                placeholder="City, Country" />
            </div>
          </div>

          <!-- Account Info -->
          <div class="border-b border-gray-200 dark:border-gray-800 px-4 py-4 space-y-4" formGroupName="account">
            <h2 class="text-sm font-extrabold text-gray-900 dark:text-white">Account Settings</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Username</label>
                <input formControlName="username" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm" />
                @if (getNestedFieldError('account', 'username')) {
                  <p class="text-xs text-red-500 mt-1">{{ getNestedFieldError('account', 'username') }}</p>
                }
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Email</label>
                <input formControlName="email" type="email"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm" />
                @if (getNestedFieldError('account', 'email')) {
                  <p class="text-xs text-red-500 mt-1">{{ getNestedFieldError('account', 'email') }}</p>
                }
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">New Password (optional)</label>
              <input formControlName="password" type="password"
                class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm"
                placeholder="Leave blank to keep current" />
              @if (getNestedFieldError('account', 'password')) {
                <p class="text-xs text-red-500 mt-1">{{ getNestedFieldError('account', 'password') }}</p>
              }
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Profile Photo URL</label>
                <input formControlName="profilePhoto" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm"
                  placeholder="https://..." />
                @if (getNestedFieldError('account', 'profilePhoto')) {
                  <p class="text-xs text-red-500 mt-1">{{ getNestedFieldError('account', 'profilePhoto') }}</p>
                }
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Background Photo URL</label>
                <input formControlName="profileBackground" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm"
                  placeholder="https://..." />
                @if (getNestedFieldError('account', 'profileBackground')) {
                  <p class="text-xs text-red-500 mt-1">{{ getNestedFieldError('account', 'profileBackground') }}</p>
                }
              </div>
            </div>
          </div>

          <!-- Social Links -->
          <div class="px-4 py-4 space-y-4">
            <h2 class="text-sm font-extrabold text-gray-900 dark:text-white">Social Links</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">LinkedIn</label>
                <input formControlName="linkedin" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm"
                  placeholder="https://linkedin.com/in/..." />
                @if (getFieldError('linkedin')) {
                  <p class="text-xs text-red-500 mt-1">{{ getFieldError('linkedin') }}</p>
                }
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">X (Twitter)</label>
                <input formControlName="twitter" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm"
                  placeholder="https://x.com/..." />
                @if (getFieldError('twitter')) {
                  <p class="text-xs text-red-500 mt-1">{{ getFieldError('twitter') }}</p>
                }
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Instagram</label>
                <input formControlName="instagram" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm"
                  placeholder="https://instagram.com/..." />
                @if (getFieldError('instagram')) {
                  <p class="text-xs text-red-500 mt-1">{{ getFieldError('instagram') }}</p>
                }
              </div>
              <div>
                <label class="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Facebook</label>
                <input formControlName="facebook" type="text"
                  class="w-full px-3 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-sm"
                  placeholder="https://facebook.com/..." />
                @if (getFieldError('facebook')) {
                  <p class="text-xs text-red-500 mt-1">{{ getFieldError('facebook') }}</p>
                }
              </div>
            </div>
          </div>
        </form>
      }
      </div>
    </div>
  `,
})
export class EditProfileComponent implements OnInit {
  form!: FormGroup;
  loading = true;
  saving = false;
  private userId = 0;
  private originalUser: UserResponseDTO | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private userApi: UserApiService,
    private notification: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userId = this.authService.currentUserId() ?? 0;
    if (this.userId) {
      this.userApi.getMe().subscribe({
        next: (user) => {
          this.originalUser = user;
          this.buildForm(user);
        },
        error: (err) => {
          this.loading = false;
          const errorMsg = err.error?.error || 'Failed to load profile';
          this.notification.error(errorMsg);
        },
      });
    }
  }

  private buildForm(user: UserResponseDTO): void {
    this.form = this.fb.group({
      firstName: [user.firstName || '', Validators.required],
      lastName: [user.lastName || '', Validators.required],
      bio: [user.bio || ''],
      location: [user.location || ''],
      linkedin: [user.linkedin || '', this.optionalUrlValidator],
      instagram: [user.instagram || '', this.optionalUrlValidator],
      facebook: [user.facebook || '', this.optionalUrlValidator],
      twitter: [user.twitter || '', this.optionalUrlValidator],
      account: this.fb.group({
        email: [user.account.email || '', [Validators.required, Validators.email]],
        username: [user.account.username || '', Validators.required],
        password: ['', this.optionalPasswordValidator],
        profilePhoto: [user.account.profilePhoto || '', this.optionalUrlValidator],
        profileBackground: [user.account.profileBackground || '', this.optionalUrlValidator],
      }),
    });
    this.loading = false;
  }

  private optionalUrlValidator = (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value || value.trim() === '') {
      return null; // Optional field
    }
    if (!URL_PATTERN.test(value)) {
      return { invalidUrl: true };
    }
    return null;
  };

  private optionalPasswordValidator = (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value || value.trim() === '') {
      return null; // Optional field
    }
    if (value.length < 6) {
      return { minlength: { requiredLength: 6, actualLength: value.length } };
    }
    return null;
  };

  getFieldError(fieldName: string): string | null {
    const field = this.form?.get(fieldName);
    if (!field || !field.errors || !field.touched) return null;
    if (field.errors['required']) return 'This field is required';
    if (field.errors['invalidUrl']) return 'Please enter a valid URL';
    return null;
  }

  getNestedFieldError(groupName: string, fieldName: string): string | null {
    const group = this.form?.get(groupName);
    const field = group?.get(fieldName);
    if (!field || !field.errors || !field.touched) return null;
    if (field.errors['required']) return 'This field is required';
    if (field.errors['email']) return 'Please enter a valid email address';
    if (field.errors['minlength']) return `Minimum ${field.errors['minlength'].requiredLength} characters`;
    if (field.errors['invalidUrl']) return 'Please enter a valid URL';
    return null;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.form.controls).forEach((key) => {
        this.form.get(key)?.markAsTouched();
      });
      const accountGroup = this.form.get('account') as FormGroup;
      if (accountGroup) {
        Object.keys(accountGroup.controls).forEach((key) => {
          accountGroup.get(key)?.markAsTouched();
        });
      }
      return;
    }

    this.saving = true;
    const formValue = this.form.value;

    // Build the payload, excluding empty password
    const payload = {
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      bio: formValue.bio || null,
      location: formValue.location || null,
      linkedin: formValue.linkedin || null,
      instagram: formValue.instagram || null,
      facebook: formValue.facebook || null,
      twitter: formValue.twitter || null,
      account: {
        email: formValue.account.email,
        username: formValue.account.username,
        profilePhoto: formValue.account.profilePhoto || null,
        profileBackground: formValue.account.profileBackground || null,
        // Only include password if provided
        ...(formValue.account.password ? { password: formValue.account.password } : {}),
      },
    };

    this.userApi.updateUser(this.userId, payload).subscribe({
      next: () => {
        this.notification.success('Profile updated successfully!');
        this.router.navigate(['/profile']);
        this.saving = false;
      },
      error: (err) => {
        this.saving = false;
        const errorMsg = err.error?.error || 'Failed to update profile';
        this.notification.error(errorMsg);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/profile']);
  }
}
