import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-avatar',
  standalone: true,
  template: `
    @if (src()) {
      <img [src]="src()" [alt]="alt()" class="rounded-full object-cover shrink-0" [class]="sizeClass()" />
    } @else {
      <div class="rounded-full bg-sky-500 text-white font-bold flex items-center justify-center shrink-0 select-none" [class]="sizeClass()">
        {{ initials() }}
      </div>
    }
  `,
})
export class UiAvatarComponent {
  src = input<string | null | undefined>(null);
  alt = input('avatar');
  initials = input('?');
  size = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');

  sizeClass(): string {
    switch (this.size()) {
      case 'xs': return 'h-7 w-7 text-[10px]';
      case 'sm': return 'h-8 w-8 text-xs';
      case 'lg': return 'h-14 w-14 text-lg';
      case 'xl': return 'h-20 w-20 text-2xl';
      default:   return 'h-10 w-10 text-sm';
    }
  }
}
