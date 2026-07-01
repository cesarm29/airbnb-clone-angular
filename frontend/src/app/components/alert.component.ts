import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';

export interface AlertState {
  message: string;
  type: 'success' | 'error' | 'info';
}

let alertInstance: AlertComponent | null = null;

export function showAlert(message: string, type: 'success' | 'error' | 'info' = 'info') {
  if (alertInstance) {
    alertInstance.show(message, type);
  }
}

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [NgIf],
  template: `
    <div *ngIf="visible" class="fixed top-4 right-4 z-50 px-6 py-3 rounded-xl shadow-lg text-white transition-all duration-300"
         [class.bg-green-500]="type === 'success'"
         [class.bg-red-500]="type === 'error'"
         [class.bg-blue-500]="type === 'info'">
      {{ message }}
    </div>
  `,
})
export class AlertComponent {
  visible = false;
  message = '';
  type: 'success' | 'error' | 'info' = 'info';

  constructor() {
    alertInstance = this;
  }

  show(message: string, type: 'success' | 'error' | 'info' = 'info') {
    this.message = message;
    this.type = type;
    this.visible = true;
    setTimeout(() => { this.visible = false; }, 3000);
  }
}
