import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  readonly sidebarCollapsed = signal(false);

  toggleSidebar(): void {
    this.sidebarCollapsed.update((value) => !value);
  }

  expandSidebar(): void {
    this.sidebarCollapsed.set(false);
  }

  collapseSidebar(): void {
    this.sidebarCollapsed.set(true);
  }
}
