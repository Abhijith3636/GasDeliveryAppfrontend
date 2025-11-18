import { Component, signal } from '@angular/core';
import { SidebarComponent } from '../components/sidebar.component';
import { AppbarComponent } from '../components/appbar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [SidebarComponent, AppbarComponent, RouterOutlet],
  template: `
    <div class="flex h-screen overflow-hidden bg-gray-100">

      <!-- Sidebar (fixed width, does NOT affect content width) -->
      <app-sidebar
        class="hidden md:block"
        [collapsed]="collapsed()">
      </app-sidebar>

      <!-- Mobile sidebar (overlay) -->
      <app-sidebar
        class="md:hidden"
        [mobileOpen]="mobileOpen()"
        (closeMobile)="mobileOpen.set(false)">
      </app-sidebar>

      <!-- Main Area -->
      <div class="flex-1 flex flex-col">

        <!-- APP BAR -->
        <app-appbar (toggleSidebar)="toggleSidebar()"></app-appbar>

        <!-- PAGE CONTENT -->
        <div class="p-4 md:p-6 overflow-y-auto h-full">
          <router-outlet></router-outlet>
        </div>

      </div>

    </div>
  `
})
export class LayoutComponent {

  collapsed = signal(false);
  mobileOpen = signal(false);

  toggleSidebar() {
    if (window.innerWidth < 768) {
      this.mobileOpen.update(v => !v);   // mobile → drawer
    } else {
      this.collapsed.update(v => !v);    // desktop → collapse
    }
  }
}
