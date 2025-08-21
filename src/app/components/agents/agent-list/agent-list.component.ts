import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AgentService } from '../../../services/agent.service';
import { Agent } from '../../../models/agent.model';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-agent-list',
  standalone: true,
  imports: [],
  template: `
    <div class="p-6">
      <div class="mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Lista de Agentes</h2>
      </div>

      @if (agents.length === 0) {
        <div class="bg-gray-800 rounded-lg p-8 text-center">
          <p class="text-gray-400">No hay agentes registrados</p>
        </div>
      } @else {
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (agent of agents; track agent.id) {
            <div class="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
              <div class="flex justify-between items-start mb-4">
                <h3 class="text-xl font-semibold text-white">{{ agent.nombre }}</h3>
                <span 
                  class="px-2 py-1 text-xs font-medium rounded-full"
                  [class]="agent.estado === 'Activo' ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'">
                  {{ agent.estado }}
                </span>
              </div>
              
              <p class="text-gray-400 mb-2">{{ agent.rol }}</p>
              <p class="text-gray-500 text-sm mb-4">
                {{ agent.cursos.length }} curso{{ agent.cursos.length !== 1 ? 's' : '' }} asignado{{ agent.cursos.length !== 1 ? 's' : '' }}
              </p>
              
              <div class="flex space-x-2">
                <button 
                  (click)="viewAgent(agent.id)"
                  class="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
                  Ver detalle
                </button>
                <button 
                  (click)="editAgent(agent.id)"
                  class="px-3 py-1 text-sm bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors">
                  Editar
                </button>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `
})
export class AgentListComponent implements OnInit {
  agents: Agent[] = [];

  constructor(
    private agentService: AgentService,
    private router: Router
  ) {}

  ngOnInit() {
    this.agentService.getAgents().subscribe(agents => {
      this.agents = agents;
    });
  }

  viewAgent(id: number) {
    this.router.navigate(['/agents', id]);
  }

  editAgent(id: number) {
    this.router.navigate(['/agents', id, 'edit']);
  }
}