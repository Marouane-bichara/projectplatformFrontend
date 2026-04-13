import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PublicNavbarComponent } from './public-navbar.component';
import { FooterComponent } from './footer.component';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, PublicNavbarComponent, FooterComponent],
  template: `
    <div class="min-h-screen flex flex-col bg-white dark:bg-black">
      <app-public-navbar />
      <main class="flex-1 pt-14">
        <router-outlet />
      </main>
      <app-footer />
    </div>
  `,
})
export class PublicLayoutComponent {}
