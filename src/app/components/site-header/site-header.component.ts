import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-site-header',
  standalone: true,
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
})
export class SiteHeaderComponent {
  @Input() desktopSidebarOpen = true;
  @Output() desktopSidebarToggle = new EventEmitter<void>();
  menuOpen = false;
  activeSection = 'home';

  navigateTo(section: string): void {
    this.activeSection = section;
    this.menuOpen = false;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}