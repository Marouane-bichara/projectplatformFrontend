import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-loader',
  standalone: true,
  template: `
    <div [class]="wrapClass()">
      <span class="block h-5 w-5 rounded-full border-2 border-gray-200 dark:border-zinc-700 border-t-sky-500 animate-spin"
            style="animation: spin 0.7s linear infinite;"></span>
      @if (label()) {
        <span class="text-sm text-gray-500 dark:text-zinc-500">{{ label() }}</span>
      }
    </div>
  `,
})
export class UiLoaderComponent {
  label = input('');
  centered = input(false);

  wrapClass(): string {
    const base = 'inline-flex items-center gap-2.5';
    return this.centered() ? base + ' justify-center w-full py-12' : base;
  }
}
