import { Component, input, output } from '@angular/core';

@Component({
  selector: 'ui-modal',
  standalone: true,
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-[90] bg-slate-950/50 backdrop-blur-sm" (click)="closed.emit()"></div>
      <div class="fixed inset-0 z-[91] flex items-center justify-center p-4">
        <section class="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-5 shadow-xl shadow-black/20">
          <header class="mb-3 flex items-center justify-between">
            <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100">{{ title() }}</h2>
            <button type="button" (click)="closed.emit()" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200">x</button>
          </header>
          <ng-content />
        </section>
      </div>
    }
  `,
})
export class UiModalComponent {
  open = input(false);
  title = input('Dialog');
  closed = output<void>();
}
