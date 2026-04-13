import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardNavbarComponent } from './dashboard-navbar.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterOutlet, DashboardNavbarComponent],
  template: `
    <div class="min-h-screen bg-white dark:bg-black">
      <app-dashboard-navbar />
      <!-- Offset for fixed sidebar on desktop, bottom-nav on mobile -->
      <main class="md:ml-[72px] lg:ml-[260px] pb-16 md:pb-0 border-r border-gray-200 dark:border-zinc-800 min-h-screen">
        <router-outlet />
      </main>
    </div>
  `,
})
export class DashboardLayoutComponent {}
