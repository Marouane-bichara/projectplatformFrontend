import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="border-t border-gray-200 dark:border-zinc-800 py-5 bg-white dark:bg-black">
      <div class="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div class="flex items-center gap-5 text-sm text-gray-500 dark:text-zinc-500">
          <a href="#" class="hover:text-gray-900 dark:hover:text-white transition-colors">About</a>
          <a href="#" class="hover:text-gray-900 dark:hover:text-white transition-colors">Privacy</a>
          <a href="#" class="hover:text-gray-900 dark:hover:text-white transition-colors">Terms</a>
        </div>
        <p class="text-sm text-gray-400 dark:text-zinc-600">&copy; {{ year }} Fluxis</p>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
