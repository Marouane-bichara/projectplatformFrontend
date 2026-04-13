import { Component, OnInit } from '@angular/core';
import { UserApiService } from '../../../core/services/user-api.service';
import { UserResponseDTO } from '../../../core/models/user-response.model';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  template: `
    <div class="max-w-2xl mx-auto">
      <!-- Sticky header -->
      <div class="sticky top-0 z-10 px-4 h-14 flex items-center bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <h1 class="text-xl font-extrabold text-gray-900 dark:text-white">Admin Dashboard</h1>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-3 divide-x divide-gray-200 dark:divide-gray-800 border-b border-gray-200 dark:border-gray-800">
        <div class="px-4 py-4 text-center">
          <p class="text-2xl font-extrabold text-gray-900 dark:text-white">{{ users.length }}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Total Users</p>
        </div>
        <div class="px-4 py-4 text-center">
          <p class="text-2xl font-extrabold text-gray-900 dark:text-white">{{ adminCount }}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Admins</p>
        </div>
        <div class="px-4 py-4 text-center">
          <p class="text-2xl font-extrabold text-gray-900 dark:text-white">{{ users.length - adminCount }}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Regular Users</p>
        </div>
      </div>

      @if (loading) {
        <div class="flex items-center justify-center h-32">
          <svg class="animate-spin h-5 w-5 text-sky-500" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
        </div>
      }

      @if (!loading) {
        <div>
          @for (user of users; track user.idUser) {
            <div class="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
              <div class="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-sm font-bold text-gray-600 dark:text-gray-300 shrink-0">
                {{ user.firstName.charAt(0) }}{{ user.lastName.charAt(0) }}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <p class="font-bold text-sm text-gray-900 dark:text-white truncate">{{ user.firstName }} {{ user.lastName }}</p>
                  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold"
                    [class]="user.account.role === 'ADMIN' ? 'bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'">
                    {{ user.account.role }}
                  </span>
                </div>
                <p class="text-xs text-gray-500 dark:text-gray-400">&#64;{{ user.account.username }} &middot; {{ user.account.email }} &middot; {{ formatDate(user.account.creationDate) }}</p>
              </div>
              <button (click)="deleteUser(user)"
                class="text-red-500 hover:text-red-600 text-sm font-bold transition-colors shrink-0">
                Delete
              </button>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class AdminDashboardComponent implements OnInit {
  users: UserResponseDTO[] = [];
  loading = true;
  adminCount = 0;

  constructor(
    private userApi: UserApiService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userApi.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.adminCount = users.filter((u) => u.account.role === 'ADMIN').length;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  deleteUser(user: UserResponseDTO): void {
    if (!confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) return;

    this.userApi.deleteUser(user.idUser).subscribe({
      next: () => {
        this.notification.success('User deleted successfully.');
        this.users = this.users.filter((u) => u.idUser !== user.idUser);
        this.adminCount = this.users.filter((u) => u.account.role === 'ADMIN').length;
      },
      error: () => this.notification.error('Failed to delete user.'),
    });
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString();
  }
}
