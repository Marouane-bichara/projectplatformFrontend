import { Component, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-dashboard-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <!-- Desktop sidebar -->
    <nav class="hidden md:flex fixed top-0 left-0 h-full w-18 lg:w-65 border-r border-gray-200 dark:border-zinc-800 bg-white dark:bg-black flex-col justify-between py-3 px-3 z-50">
      <div class="flex flex-col gap-1">
        <a routerLink="/dashboard" class="flex items-center gap-3 p-3 mb-2 group">
          <div class="w-9 h-9 rounded-xl bg-linear-to-br from-sky-400 to-indigo-600 flex items-center justify-center shrink-0 shadow-sm shadow-sky-500/30">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <span class="text-xl font-black text-gray-900 dark:text-white hidden lg:block tracking-tight">Fluxis</span>
        </a>

        <!-- Nav links -->
        <a routerLink="/dashboard" routerLinkActive="font-extrabold" [routerLinkActiveOptions]="{exact: true}"
          class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span class="text-[17px] hidden lg:block">Home</span>
        </a>

        <a routerLink="/chat" routerLinkActive="font-extrabold"
          class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span class="text-[17px] hidden lg:block">Messages</span>
        </a>

        <a routerLink="/discover" routerLinkActive="font-extrabold"
          class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span class="text-[17px] hidden lg:block">Explore</span>
        </a>

        <a routerLink="/requests" routerLinkActive="font-extrabold"
          class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span class="text-[17px] hidden lg:block">Requests</span>
        </a>

        <a routerLink="/following" routerLinkActive="font-extrabold"
          class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span class="text-[17px] hidden lg:block">Following</span>
        </a>

        <a routerLink="/profile" routerLinkActive="font-extrabold"
          class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
          <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span class="text-[17px] hidden lg:block">Profile</span>
        </a>

        @if (authService.isAdmin()) {
          <a routerLink="/admin" routerLinkActive="font-extrabold"
            class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
            <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span class="text-[17px] hidden lg:block">Admin</span>
          </a>
        }
      </div>

      <!-- Bottom section -->
      <div class="flex flex-col gap-1">
        <button (click)="theme.toggle()"
          class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors w-full">
          @if (theme.isDark()) {
            <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span class="text-[17px] hidden lg:block">Light mode</span>
          } @else {
            <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <span class="text-[17px] hidden lg:block">Dark mode</span>
          }
        </button>

        <button (click)="authService.logout()"
          class="flex items-center gap-4 px-3 py-3 rounded-full text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors w-full">
          <div class="w-9 h-9 rounded-full bg-sky-500 flex items-center justify-center text-sm font-bold text-white shrink-0">
            {{ initials() }}
          </div>
          <div class="hidden lg:flex flex-col items-start min-w-0">
            <span class="text-sm font-bold text-gray-900 dark:text-white truncate">{{ authService.currentUsername() }}</span>
            <span class="text-xs text-gray-500 dark:text-zinc-500">Sign out</span>
          </div>
        </button>
      </div>
    </nav>

    <!-- Mobile bottom nav -->
    <nav class="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white dark:bg-black border-t border-gray-200 dark:border-zinc-800 flex items-center justify-around py-2">
      <a routerLink="/dashboard" routerLinkActive="text-sky-500" [routerLinkActiveOptions]="{exact: true}"
        class="flex flex-col items-center gap-0.5 px-3 py-1 text-gray-500 dark:text-zinc-500">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
        <span class="text-[9px] font-medium">Home</span>
      </a>
      <a routerLink="/discover" routerLinkActive="text-sky-500"
        class="flex flex-col items-center gap-0.5 px-3 py-1 text-gray-500 dark:text-zinc-500">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        <span class="text-[9px] font-medium">Explore</span>
      </a>
      <a routerLink="/chat" routerLinkActive="text-sky-500"
        class="flex flex-col items-center gap-0.5 px-3 py-1 text-gray-500 dark:text-zinc-500">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
        <span class="text-[9px] font-medium">Chat</span>
      </a>
      <a routerLink="/requests" routerLinkActive="text-sky-500"
        class="flex flex-col items-center gap-0.5 px-3 py-1 text-gray-500 dark:text-zinc-500">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
        <span class="text-[9px] font-medium">Requests</span>
      </a>
      <a routerLink="/profile" routerLinkActive="text-sky-500"
        class="flex flex-col items-center gap-0.5 px-3 py-1 text-gray-500 dark:text-zinc-500">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
        <span class="text-[9px] font-medium">Profile</span>
      </a>
    </nav>
  `,
})
export class DashboardNavbarComponent {
  initials = computed(() => {
    const u = this.authService.currentUsername();
    return u ? u.charAt(0).toUpperCase() : '?';
  });

  constructor(public authService: AuthService, public theme: ThemeService) {}
}
