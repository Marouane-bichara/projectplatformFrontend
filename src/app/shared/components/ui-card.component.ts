import { Component } from '@angular/core';

@Component({
  selector: 'ui-card',
  standalone: true,
  template: `
    <section class="rounded-2xl border border-slate-200/70 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/70 backdrop-blur-xl shadow-sm shadow-slate-900/5 dark:shadow-black/20">
      <ng-content />
    </section>
  `,
})
export class UiCardComponent {}
