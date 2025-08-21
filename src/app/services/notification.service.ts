import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  toasts$ = this.toastsSubject.asObservable();

  showToast(message: string, type: Toast['type'] = 'info', duration: number = 3000) {
    const id = Date.now();
    const newToast: Toast = { id, message, type, duration };
    const toasts = [...this.toastsSubject.getValue(), newToast];
    this.toastsSubject.next(toasts);

    if (duration > 0) {
      setTimeout(() => this.removeToast(id), duration);
    }
  }

  removeToast(id: number) {
    const toasts = this.toastsSubject.getValue().filter(toast => toast.id !== id);
    this.toastsSubject.next(toasts);
  }
}