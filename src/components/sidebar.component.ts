import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, NgIf],
  template: `
    <!-- Backdrop (mobile) -->
    <div 
      *ngIf="isMobile() && mobileOpen"
      class="fixed inset-0 bg-black/40 z-40"
      (click)="closeMobile.emit()">
    </div>

    <!-- Sidebar -->
    <div 
      class="bg-gray-900 text-white h-screen fixed md:sticky top-0 z-50 transition-all duration-300 flex flex-col"
      [class.w-60]="!collapsed"
      [class.w-16]="collapsed"
      [class.left-0]="mobileOpen"
      [class.-left-60]="isMobile() && !mobileOpen">

      <!-- Desktop Header -->
      <div class="p-4 hidden md:flex items-center justify-between">
        <span 
          class="text-xl font-bold whitespace-nowrap transition-opacity duration-200"
          [class.opacity-0]="collapsed">
          My App
        </span>
      </div>

      <!-- Navigation -->
      <nav class="mt-4 space-y-2 px-2">

        <a routerLink="/" class="nav-item">
          <span class="material-icons">dashboard</span>
          <span class="nav-text" [class.hidden]="collapsed">Dashboard</span>
        </a>

        <a routerLink="/customers" class="nav-item">
          <span class="material-icons">people</span>
          <span class="nav-text" [class.hidden]="collapsed">Customers</span>
        </a>

        <a routerLink="/stock" class="nav-item">
          <span class="material-icons">inventory</span>
          <span class="nav-text" [class.hidden]="collapsed">Stock</span>
        </a>

      </nav>
    </div>
  `,
  styles: [`
    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 6px;
      transition: background 0.2s;
    }
    .nav-item:hover {
      background: #374151;
    }
    @media (max-width: 768px) { .nav-text.hidden { display: none; } }
  `]
})
export class SidebarComponent {
  @Input() collapsed = false;    
  @Input() mobileOpen = false;   

  @Output() closeMobile = new EventEmitter<void>();
  @Output() toggleCollapse = new EventEmitter<void>();  // NEW

  isMobile() {
    return window.innerWidth < 768;
  }
}
