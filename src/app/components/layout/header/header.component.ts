import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="bg-gray-800 p-4 shadow-md">
      <h1 class="text-xl font-semibold text-white">Sistema de Gestión de Agentes de IA</h1>
    </header>
  `
})
export class HeaderComponent {}