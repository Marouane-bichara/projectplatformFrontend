import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-public-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="fixed top-0 inset-x-0 z-50 h-14 flex items-center border-b border-gray-200 dark:border-zinc-800 bg-white/90 dark:bg-black/90 backdrop-blur-md">
      <div class="max-w-6xl mx-auto px-4 w-full flex items-center justify-between">
        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-2.5 select-none">
          <div class="w-8 h-8 rounded-xl bg-linear-to-br from-sky-400 to-indigo-600 flex items-center justify-center shadow-sm">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
          </div>
          <span class="font-black text-gray-900 dark:text-white hidden sm:block tracking-tight text-[17px]">Fluxis</span>
        </a>

        <!-- Actions -->
        <div class="flex items-center gap-2">
          <button (click)="theme.toggle()"
            class="p-2 rounded-full text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
            @if (theme.isDark()) {
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            } @else {
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
            }
          </button>
          <a routerLink="/login"
            class="px-4 py-1.5 rounded-full text-sm font-bold text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors">
            Sign in
          </a>
          <a routerLink="/register"
            class="px-4 py-1.5 rounded-full text-sm font-bold bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-zinc-200 transition-colors">
            Sign up
          </a>
        </div>
      </div>
    </nav>
  `,
})
export class PublicNavbarComponent {
  constructor(public theme: ThemeService) {}
}
