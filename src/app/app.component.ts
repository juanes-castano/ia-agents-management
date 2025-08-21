import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/layout/sidebar/sidebar.component';
import { HeaderComponent } from './components/layout/header/header.component';
import { ToastContainerComponent } from './components/shared/toast-container/toast-container.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    SidebarComponent,
    HeaderComponent,
    ToastContainerComponent
  ],
 template: `
    <div class="flex min-h-screen bg-black">
      <app-sidebar />
      <div class="flex-1 flex flex-col ml-64">
        <app-header />
        <main class="flex-1 p-6 overflow-auto">
          <router-outlet />
        </main>
      </div>
    </div>
    <app-toast-container />
  `
})
export class AppComponent {
  title = 'ia-agents-management';
} 