import { Component, OnInit } from '@angular/core';
import { FollowApiService } from '../../../core/services/follow-api.service';
import { FollowRequestResponseDTO } from '../../../core/models/follow-request-response.model';
import { NotificationService } from '../../../core/services/notification.service';
import { UiAvatarComponent } from '../../../shared/components/ui-avatar.component';
import { UiLoaderComponent } from '../../../shared/components/ui-loader.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state.component';
import { buildInitials } from '../../../core/utils/user-display.util';

@Component({
  selector: 'app-follow-requests',
  standalone: true,
  imports: [UiAvatarComponent, UiLoaderComponent, EmptyStateComponent],
  template: `
    <div class="max-w-2xl mx-auto">
      <div class="sticky top-0 z-10 px-4 h-14 flex items-center justify-between bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800">
        <h1 class="text-xl font-black text-gray-900 dark:text-white">Requests</h1>
        <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400">
          {{ requests.length }} pending
        </span>
      </div>

      @if (loading) {
        <ui-loader [centered]="true" label="Loading requests..." />
      }

      @if (!loading && requests.length === 0) {
        <div class="p-4">
          <app-empty-state
            title="No pending requests"
            description="When someone asks to follow you, the request will appear here."
          />
        </div>
      }

      @if (!loading && requests.length > 0) {
        <div class="p-4 space-y-3">
          @for (req of requests; track req.id) {
            <div class="rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 shadow-sm shadow-black/5">
              <div class="flex items-start gap-3">
                <ui-avatar
                  [src]="req.follower.profilePhoto"
                  [alt]="req.follower.username"
                  [initials]="getInitials(req)"
                  size="lg"
                />

                <div class="flex-1 min-w-0">
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <p class="font-bold text-sm text-gray-900 dark:text-white">{{ req.follower.firstName }} {{ req.follower.lastName }}</p>
                      <p class="text-xs text-gray-500 dark:text-zinc-500 mt-0.5">&#64;{{ req.follower.username }}</p>
                    </div>
                    <span class="text-[11px] text-gray-400 dark:text-zinc-600 shrink-0">{{ formatDate(req.createdAt) }}</span>
                  </div>

                  <p class="text-sm text-gray-600 dark:text-zinc-400 mt-3">
                    Wants to follow you and join your private network.
                  </p>

                  <div class="flex items-center gap-2 mt-4">
                    @if (processedIds.has(req.id)) {
                      <span class="text-xs font-bold px-3 py-2 rounded-full"
                        [class]="acceptedIds.has(req.id) ? 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' : 'bg-gray-100 dark:bg-zinc-900 text-gray-600 dark:text-zinc-400'">
                        {{ acceptedIds.has(req.id) ? 'Accepted' : 'Rejected' }}
                      </span>
                    } @else {
                      <button
                        (click)="accept(req)"
                        [disabled]="processingIds.has(req.id)"
                        class="px-4 py-2 text-sm font-bold bg-gray-900 dark:bg-white text-white dark:text-black rounded-full hover:opacity-90 transition-opacity disabled:opacity-50">
                        Accept
                      </button>
                      <button
                        (click)="reject(req)"
                        [disabled]="processingIds.has(req.id)"
                        class="px-4 py-2 text-sm font-bold border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white rounded-full hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors disabled:opacity-50">
                        Reject
                      </button>
                    }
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
export class FollowRequestsComponent implements OnInit {
  requests: FollowRequestResponseDTO[] = [];
  loading = true;
  processingIds = new Set<number>();
  processedIds = new Set<number>();
  acceptedIds = new Set<number>();

  constructor(
    private followApi: FollowApiService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.followApi.getPendingRequests().subscribe({
      next: (reqs) => {
        this.requests = reqs;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  accept(req: FollowRequestResponseDTO): void {
    this.processingIds.add(req.id);
    this.followApi.acceptRequest(req.id).subscribe({
      next: () => {
        this.processingIds.delete(req.id);
        this.processedIds.add(req.id);
        this.acceptedIds.add(req.id);
        this.notification.success(`You accepted ${req.follower.username}'s request`);
      },
      error: () => {
        this.processingIds.delete(req.id);
      },
    });
  }

  reject(req: FollowRequestResponseDTO): void {
    this.processingIds.add(req.id);
    this.followApi.rejectRequest(req.id).subscribe({
      next: () => {
        this.processingIds.delete(req.id);
        this.processedIds.add(req.id);
        this.notification.info(`Request from ${req.follower.username} rejected`);
      },
      error: () => {
        this.processingIds.delete(req.id);
      },
    });
  }

  getInitials(req: FollowRequestResponseDTO): string {
    return buildInitials(req.follower.firstName, req.follower.lastName, req.follower.username.charAt(0).toUpperCase());
  }

  formatDate(value: string): string {
    return new Date(value).toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
}
