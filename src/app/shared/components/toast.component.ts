import { Component } from '@angular/core';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="fixed top-4 right-4 z-[9999] flex flex-col gap-2.5 w-80 pointer-events-none">
      @for (n of notificationService.notifications(); track n.id) {
        <div
          class="slide-in pointer-events-auto flex items-start gap-3 px-4 py-3.5 rounded-2xl shadow-2xl border text-sm font-medium"
          [class]="toastClass(n.type)"
          role="alert">
          <div class="shrink-0 mt-0.5">
            @if (n.type === 'success') {
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
            } @else if (n.type === 'error') {
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
            } @else if (n.type === 'warning') {
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
            } @else {
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            }
          </div>
          <p class="flex-1">{{ n.message }}</p>
          <button (click)="notificationService.dismiss(n.id)" class="shrink-0 opacity-60 hover:opacity-100 transition-opacity -mr-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  constructor(public notificationService: NotificationService) {}

  toastClass(type: string): string {
    switch (type) {
      case 'success': return 'bg-white dark:bg-zinc-900 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400';
      case 'error':   return 'bg-white dark:bg-zinc-900 border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-400';
      case 'warning': return 'bg-white dark:bg-zinc-900 border-amber-200 dark:border-amber-400/30 text-amber-700 dark:text-amber-400';
      default:        return 'bg-white dark:bg-zinc-900 border-sky-200 dark:border-sky-500/30 text-sky-700 dark:text-sky-400';
    }
  }
}
