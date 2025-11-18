import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-appbar',
  standalone: true,
  template: `
    <div class="w-full h-14 bg-white shadow flex items-center px-4 gap-4">

      <!-- Mobile Menu -->
      <button 
        class="md:hidden block"
        (click)="toggleSidebar.emit()">
        <span class="material-icons text-3xl">menu</span>
      </button>

      <!-- Desktop Collapse Button -->
      <button 
        class="hidden md:block"
        (click)="toggleSidebar.emit()">
        <span class="material-icons text-2xl">menu</span>
      </button>

      <span class="text-xl font-semibold">Dashboard</span>
    </div>
  `
})
export class AppbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
}
