import { Component, input, output } from '@angular/core';

@Component({
  selector: 'ui-button',
  standalone: true,
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      (click)="pressed.emit()"
      class="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-bold transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
      [class.w-full]="fullWidth()"
      [class]="variantClasses()"
    >
      <ng-content />
    </button>
  `,
})
export class UiButtonComponent {
  type = input<'button' | 'submit'>('button');
  disabled = input(false);
  variant = input<'primary' | 'secondary' | 'ghost' | 'danger'>('primary');
  fullWidth = input(false);
  pressed = output<void>();

  variantClasses(): string {
    switch (this.variant()) {
      case 'secondary':
        return 'bg-transparent border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-zinc-900';
      case 'ghost':
        return 'bg-transparent text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-900';
      case 'danger':
        return 'bg-red-500 hover:bg-red-600 text-white';
      default:
        return 'bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-zinc-200';
    }
  }
}
