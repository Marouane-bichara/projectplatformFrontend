import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div class="w-14 h-14 rounded-full bg-gray-100 dark:bg-zinc-900 flex items-center justify-center mb-4">
        <svg class="w-7 h-7 text-gray-400 dark:text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <h3 class="font-bold text-gray-900 dark:text-white mb-1">{{ title() }}</h3>
      <p class="text-sm text-gray-500 dark:text-zinc-500 max-w-xs">{{ description() }}</p>
      <ng-content />
    </div>
  `,
})
export class EmptyStateComponent {
  title = input('Nothing here yet');
  description = input('When data is available, it will show up here.');
}
