import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'ui-input',
  standalone: true,
  imports: [FormsModule],
  template: `
    <label class="block">
      @if (label()) {
        <span class="mb-1.5 block text-xs font-semibold text-slate-500 dark:text-slate-400">{{ label() }}</span>
      }
      <input
        [type]="type()"
        [placeholder]="placeholder()"
        [value]="value()"
        class="w-full rounded-xl border border-slate-300/70 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
      />
    </label>
  `,
})
export class UiInputComponent {
  label = input('');
  type = input('text');
  placeholder = input('');
  value = input('');
}
