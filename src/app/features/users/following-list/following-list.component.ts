import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FollowApiService } from '../../../core/services/follow-api.service';
import { ChatApiService } from '../../../core/services/chat-api.service';
import { FollowUserSummaryDTO } from '../../../core/models/follow-user-summary.model';
import { NotificationService } from '../../../core/services/notification.service';
import { HttpErrorResponse } from '@angular/common/http';
import { UiAvatarComponent } from '../../../shared/components/ui-avatar.component';
import { UiLoaderComponent } from '../../../shared/components/ui-loader.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state.component';
import { buildInitials } from '../../../core/utils/user-display.util';

@Component({
  selector: 'app-following-list',
  standalone: true,
  imports: [RouterLink, UiAvatarComponent, UiLoaderComponent, EmptyStateComponent],
  template: `
    <div class="max-w-2xl mx-auto">
      <div class="sticky top-0 z-10 px-4 h-14 flex items-center justify-between bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800">
        <h1 class="text-xl font-black text-gray-900 dark:text-white">Following</h1>
        <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400">
          {{ following.length }} people
        </span>
      </div>

      @if (loading) {
        <ui-loader [centered]="true" label="Loading people you follow..." />
      }

      @if (!loading && following.length === 0) {
        <div class="p-4">
          <app-empty-state
            title="No connections yet"
            description="Discover people, send requests, and your accepted follows will appear here."
          />
        </div>
      }

      @if (!loading && following.length > 0) {
        <div class="p-4 space-y-3">
          @for (user of following; track user.idUser) {
            <div class="rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 shadow-sm shadow-black/5">
              <div class="flex items-start gap-3">
                <ui-avatar
                  [src]="user.profilePhoto"
                  [alt]="user.username"
                  [initials]="getInitials(user)"
                  size="lg"
                />

                <div class="flex-1 min-w-0">
                  <p class="font-bold text-sm text-gray-900 dark:text-white">{{ user.firstName }} {{ user.lastName }}</p>
                  <p class="text-xs text-gray-500 dark:text-zinc-500 mt-0.5">&#64;{{ user.username }}</p>
                  <p class="text-sm text-gray-600 dark:text-zinc-400 mt-3">You can start a private conversation any time.</p>

                  <div class="flex items-center gap-2 mt-4">
                    <a
                      [routerLink]="['/profile', user.idUser]"
                      class="px-4 py-2 text-sm font-bold border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white rounded-full hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors">
                      View profile
                    </a>
                    <button
                      (click)="startChat(user)"
                      [disabled]="messagingIds.has(user.idUser)"
                      class="px-4 py-2 text-sm font-bold bg-gray-900 dark:bg-white text-white dark:text-black rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2">
                      @if (messagingIds.has(user.idUser)) {
                        <svg class="h-4 w-4" viewBox="0 0 24 24" style="animation: spin 0.7s linear infinite;">
                          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
                          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Opening
                      } @else {
                        Message
                      }
                    </button>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class FollowingListComponent implements OnInit {
  following: FollowUserSummaryDTO[] = [];
  loading = true;
  messagingIds = new Set<number>();

  constructor(
    private followApi: FollowApiService,
    private chatApi: ChatApiService,
    private notification: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.followApi.getFollowingList().subscribe({
      next: (users) => {
        this.following = users;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  startChat(user: FollowUserSummaryDTO): void {
    this.messagingIds.add(user.idUser);
    this.chatApi.getOrCreateConversation(user.idUser).subscribe({
      next: (conversationId) => {
        this.messagingIds.delete(user.idUser);
        this.router.navigate(['/chat', conversationId]);
      },
      error: (err: HttpErrorResponse) => {
        this.messagingIds.delete(user.idUser);
        // 403 is already handled by the error interceptor with the follow-gate message
      },
    });
  }

  getInitials(user: FollowUserSummaryDTO): string {
    return buildInitials(user.firstName, user.lastName, user.username.charAt(0).toUpperCase());
  }
}
