import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, switchMap, of, takeUntil, catchError, map } from 'rxjs';
import { FollowApiService } from '../../../core/services/follow-api.service';
import { FollowUserSummaryDTO } from '../../../core/models/follow-user-summary.model';
import { NotificationService } from '../../../core/services/notification.service';
import { UiLoaderComponent } from '../../../shared/components/ui-loader.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state.component';
import { UiAvatarComponent } from '../../../shared/components/ui-avatar.component';
import { buildInitials } from '../../../core/utils/user-display.util';

@Component({
  selector: 'app-discover-users',
  standalone: true,
  imports: [FormsModule, UiLoaderComponent, EmptyStateComponent, UiAvatarComponent],
  template: `
    <div class="max-w-2xl mx-auto">
      <!-- Header -->
      <div class="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-4 py-3">
        <h1 class="text-xl font-extrabold text-gray-900 dark:text-white">Explore</h1>
      </div>

      <!-- Search bar -->
      <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-800">
        <div class="relative">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearchChange($event)"
            placeholder="Search users"
            class="w-full pl-10 pr-4 py-2.5 rounded-full bg-gray-100 dark:bg-gray-900 border border-transparent focus:border-sky-500 focus:bg-white dark:focus:bg-black text-sm text-gray-900 dark:text-white placeholder-gray-500 outline-none transition-all"
          />
        </div>
      </div>

      <!-- Loading -->
      @if (searching) {
        <ui-loader [centered]="true" label="Searching users..." />
      }

      <!-- Empty state -->
      @if (!searching && !searchQuery && results.length === 0) {
        <div class="p-4">
          <app-empty-state title="Find people to follow" description="Start typing to discover users by name or username." />
        </div>
      }

      @if (!searching && searchError) {
        <div class="p-4">
          <div class="rounded-3xl border border-red-200 dark:border-red-500/25 bg-red-50 dark:bg-red-500/10 px-4 py-4">
            <p class="text-sm font-bold text-red-700 dark:text-red-400">Search failed</p>
            <p class="text-sm text-red-600 dark:text-red-300 mt-1">{{ searchError }}</p>
          </div>
        </div>
      }

      <!-- No results -->
      @if (!searching && hasSearchQuery && !searchError && results.length === 0) {
        <div class="p-4">
          <app-empty-state [title]="'No users found'" [description]="'No matches for ' + trimmedQuery + '.'" />
        </div>
      }

      <!-- Results -->
      @if (!searching && !searchError && results.length > 0) {
        @for (user of results; track user.idUser) {
          <div class="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
            <ui-avatar
              [src]="user.profilePhoto"
              [alt]="user.username"
              [initials]="getInitials(user)"
            />

            <div class="flex-1 min-w-0">
              <p class="font-bold text-sm text-gray-900 dark:text-white truncate">{{ user.firstName }} {{ user.lastName }}</p>
              <p class="text-xs text-gray-500 dark:text-gray-400">&#64;{{ user.username }}</p>
            </div>

            <button
              (click)="sendFollow(user)"
              [disabled]="pendingIds.has(user.idUser) || sentIds.has(user.idUser)"
              class="px-4 py-1.5 text-sm font-bold rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
              [class]="sentIds.has(user.idUser)
                ? 'bg-transparent text-gray-500 dark:text-gray-400 border border-gray-300 dark:border-gray-700'
                : 'bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200'">
              @if (pendingIds.has(user.idUser)) {
                <svg class="animate-spin h-4 w-4 mx-auto" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              } @else if (sentIds.has(user.idUser)) {
                Pending
              } @else {
                Follow
              }
            </button>
          </div>
        }
      }
    </div>
  `,
})
export class DiscoverUsersComponent implements OnInit, OnDestroy {
  searchQuery = '';
  results: FollowUserSummaryDTO[] = [];
  searching = false;
  searchError = '';
  pendingIds = new Set<number>();
  sentIds = new Set<number>();

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(
    private followApi: FollowApiService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.searchSubject
      .pipe(
        debounceTime(350),
        distinctUntilChanged(),
        switchMap((query) => {
          const normalizedQuery = this.normalizeQuery(query);

          if (!normalizedQuery) {
            this.results = [];
            this.searching = false;
            this.searchError = '';
            return of([]);
          }

          this.searching = true;
          this.searchError = '';
          return this.followApi.searchUsers(normalizedQuery).pipe(
            map((users) => users.filter((user) => this.matchesSearch(user, normalizedQuery))),
            catchError((error: HttpErrorResponse) => {
              this.searchError = this.getSearchErrorMessage(error);
              return of([]);
            })
          );
        }),
        takeUntil(this.destroy$)
      )
      .subscribe((users) => {
        this.results = users;
        this.searching = false;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearchChange(query: string): void {
    this.searchSubject.next(query);
  }

  sendFollow(user: FollowUserSummaryDTO): void {
    this.pendingIds.add(user.idUser);
    this.followApi.sendFollowRequest(user.idUser).subscribe({
      next: () => {
        this.pendingIds.delete(user.idUser);
        this.sentIds.add(user.idUser);
        this.notification.success(`Follow request sent to ${user.username}`);
      },
      error: () => {
        this.pendingIds.delete(user.idUser);
      },
    });
  }

  getInitials(user: FollowUserSummaryDTO): string {
    return buildInitials(user.firstName, user.lastName, user.username.charAt(0).toUpperCase());
  }

  get hasSearchQuery(): boolean {
    return this.trimmedQuery.length > 0;
  }

  get trimmedQuery(): string {
    return this.searchQuery.trim();
  }

  private normalizeQuery(query: string): string {
    return query.trim().replace(/^@+/, '').toLowerCase();
  }

  private matchesSearch(user: FollowUserSummaryDTO, normalizedQuery: string): boolean {
    const fullName = `${user.firstName} ${user.lastName}`.trim().toLowerCase();
    const compactName = `${user.firstName}${user.lastName}`.trim().toLowerCase();
    const username = user.username.toLowerCase();

    return fullName.includes(normalizedQuery)
      || compactName.includes(normalizedQuery)
      || username.includes(normalizedQuery);
  }

  private getSearchErrorMessage(error: HttpErrorResponse): string {
    const backendMessage = error.error?.message || error.error?.error || error.message;

    if (error.status === 401) {
      return backendMessage || 'Session expired. Please log in again.';
    }
    if (error.status === 403) {
      return backendMessage || 'Forbidden.';
    }
    if (error.status === 409) {
      return backendMessage || 'Conflict detected.';
    }
    if (error.status >= 500) {
      return backendMessage || 'A server error occurred. Please try again later.';
    }

    return backendMessage || 'Search failed. Please try again.';
  }
}
