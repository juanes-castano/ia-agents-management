import { Component } from '@angular/core';
import { NotificationService } from '../../../services/notification.service';
import { ToastComponent } from '../toast/toast.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [ToastComponent],
  template: `
    <div class="fixed top-4 right-4 z-50 flex flex-col space-y-2">
      @for (toast of toasts; track toast.id) {
        <app-toast 
          [toast]="toast" 
          (onClose)="removeToast(toast.id)">
        </app-toast>
      }
    </div>
  `
})
export class ToastContainerComponent {
  toasts: any[] = [];

  constructor(private notificationService: NotificationService) {
    this.notificationService.toasts$.subscribe(toasts => {
      this.toasts = toasts;
    });
  }

  removeToast(id: number) {
    this.notificationService.removeToast(id);
  }
}