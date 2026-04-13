import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { UserApiService } from '../../../core/services/user-api.service';
import { UserResponseDTO } from '../../../core/models/user-response.model';
import { UiAvatarComponent } from '../../../shared/components/ui-avatar.component';
import { UiLoaderComponent } from '../../../shared/components/ui-loader.component';
import { buildInitials } from '../../../core/utils/user-display.util';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, UiAvatarComponent, UiLoaderComponent],
  template: `
    <div class="h-[calc(100vh-80px)] overflow-y-auto">
      <div class="max-w-2xl mx-auto">
        @if (loading) {
          <ui-loader [centered]="true" label="Loading profile..." />
        }

        @if (!loading && user) {
          <div class="relative h-40 sm:h-52 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.45),transparent_35%),linear-gradient(135deg,#111827,#09090b_65%)] border-b border-gray-200 dark:border-zinc-800"
             [style.backgroundImage]="user.account.profileBackground ? 'url(' + user.account.profileBackground + ')' : 'none'"
             [style.backgroundSize]="user.account.profileBackground ? 'cover' : 'auto'"
             [style.backgroundPosition]="user.account.profileBackground ? 'center' : 'auto'"></div>

        <div class="px-4 pb-8">
          <div class="flex items-end justify-between gap-4 -mt-14 sm:-mt-16 relative z-10">
            <ui-avatar
              [src]="user.account.profilePhoto"
              [alt]="user.account.username"
              [initials]="initials"
              size="xl"
            />
            @if (isOwnProfile) {
              <a routerLink="/profile/edit"
                class="mb-2 px-4 py-2 text-sm font-bold border border-gray-300 dark:border-zinc-700 rounded-full text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors">
                Edit profile
              </a>
            }
          </div>

          <div class="mt-4 flex items-start justify-between gap-4">
            <div>
              <h1 class="text-2xl font-black text-gray-900 dark:text-white">{{ user.firstName }} {{ user.lastName }}</h1>
              <p class="text-sm text-gray-500 dark:text-zinc-500 mt-1">&#64;{{ user.account.username }}</p>
            </div>
          </div>

          @if (user.bio) {
            <p class="text-sm text-gray-800 dark:text-zinc-200 mt-4 leading-6">{{ user.bio }}</p>
          }

          <div class="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-sm text-gray-500 dark:text-zinc-500">
            @if (user.location) {
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                {{ user.location }}
              </span>
            }
            <span class="flex items-center gap-1.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              {{ user.account.email }}
            </span>
            <span class="flex items-center gap-1.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10m-11 9h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v11a2 2 0 002 2z" /></svg>
              Joined {{ joinedDate }}
            </span>
          </div>

          <div class="mt-6 rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm shadow-black/5">
            <h2 class="font-black text-gray-900 dark:text-white text-sm mb-4">Profile details</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div class="rounded-2xl bg-gray-50 dark:bg-zinc-900 px-4 py-3">
                <p class="text-xs text-gray-500 dark:text-zinc-500">Display name</p>
                <p class="font-bold text-gray-900 dark:text-white mt-1">{{ user.firstName }} {{ user.lastName }}</p>
              </div>
              <div class="rounded-2xl bg-gray-50 dark:bg-zinc-900 px-4 py-3">
                <p class="text-xs text-gray-500 dark:text-zinc-500">Username</p>
                <p class="font-bold text-gray-900 dark:text-white mt-1">&#64;{{ user.account.username }}</p>
              </div>
            </div>
          </div>

          @if (user.linkedin || user.twitter || user.instagram || user.facebook) {
            <div class="mt-4 rounded-3xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm shadow-black/5">
              <h2 class="font-black text-gray-900 dark:text-white text-sm mb-4">Social links</h2>
              <div class="flex flex-wrap gap-2">
                @if (user.linkedin) {
                  <a [href]="user.linkedin" target="_blank" class="px-3 py-2 rounded-full bg-sky-100 dark:bg-sky-500/15 text-sky-700 dark:text-sky-400 text-sm font-bold hover:opacity-90">LinkedIn</a>
                }
                @if (user.twitter) {
                  <a [href]="user.twitter" target="_blank" class="px-3 py-2 rounded-full bg-sky-100 dark:bg-sky-500/15 text-sky-700 dark:text-sky-400 text-sm font-bold hover:opacity-90">X</a>
                }
                @if (user.instagram) {
                  <a [href]="user.instagram" target="_blank" class="px-3 py-2 rounded-full bg-sky-100 dark:bg-sky-500/15 text-sky-700 dark:text-sky-400 text-sm font-bold hover:opacity-90">Instagram</a>
                }
                @if (user.facebook) {
                  <a [href]="user.facebook" target="_blank" class="px-3 py-2 rounded-full bg-sky-100 dark:bg-sky-500/15 text-sky-700 dark:text-sky-400 text-sm font-bold hover:opacity-90">Facebook</a>
                }
              </div>
            </div>
          }
        </div>
      }
      </div>
    </div>
  `,
})
export class ProfileComponent implements OnInit {
  user: UserResponseDTO | null = null;
  loading = true;
  isOwnProfile = false;
  initials = '?';
  joinedDate = '';

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private userApi: UserApiService
  ) {}

  ngOnInit(): void {
    const routeId = Number(this.route.snapshot.paramMap.get('id'));
    const currentUserId = this.authService.currentUserId();
    const userId = Number.isFinite(routeId) && routeId > 0 ? routeId : currentUserId;
    this.isOwnProfile = !!userId && userId === currentUserId;

    if (userId) {
      this.userApi.getUserById(userId).subscribe({
        next: (user) => {
          this.user = user;
          this.initials = buildInitials(user.firstName, user.lastName, user.account.username.charAt(0).toUpperCase());
          this.joinedDate = new Date(user.account.creationDate).toLocaleDateString([], { month: 'short', year: 'numeric' });
          this.loading = false;
        },
        error: () => (this.loading = false),
      });
    }
  }
}
