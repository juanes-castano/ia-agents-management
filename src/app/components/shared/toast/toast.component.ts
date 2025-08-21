import { Component, Input } from '@angular/core';
import { Toast } from '../../../services/notification.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [NgClass],
  template: `
    <div 
      class="fixed top-4 right-4 z-50 max-w-sm w-full transition-transform duration-300 ease-in-out"
      [class]="'transform transition-all duration-300 ' + (toast ? 'translate-x-0' : 'translate-x-full')">
      <div 
        class="rounded-lg p-4 shadow-lg border"
        [ngClass]="{
          'bg-green-800 border-green-700 text-green-100': toast?.type === 'success',
          'bg-red-800 border-red-700 text-red-100': toast?.type === 'error',
          'bg-blue-800 border-blue-700 text-blue-100': toast?.type === 'info',
          'bg-yellow-800 border-yellow-700 text-yellow-100': toast?.type === 'warning'
        }">
        <div class="flex items-start justify-between">
          <p class="text-sm font-medium">{{ toast?.message }}</p>
          <button 
            (click)="onClose()"
            class="ml-4 inline-flex rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
            [ngClass]="{
              'focus:ring-green-500': toast?.type === 'success',
              'focus:ring-red-500': toast?.type === 'error',
              'focus:ring-blue-500': toast?.type === 'info',
              'focus:ring-yellow-500': toast?.type === 'warning'
            }">
            <span class="sr-only">Cerrar</span>
            <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `
})
export class ToastComponent {
  @Input() toast: Toast | null = null;
  @Input() onClose: () => void = () => {};
}