import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AgentService } from '../../../services/agent.service';
import { Agent, Course } from '../../../models/agent.model';
import { NotificationService } from '../../../services/notification.service';
import { ModalComponent } from '../../shared/modal/modal.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agent-detail',
  standalone: true,
  imports: [ModalComponent, FormsModule],
  template: `
    <div>
      <div class="mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">Detalle del Agente</h2>
        <button 
          (click)="goBack()"
          class="px-4 py-2 text-sm bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors">
          Volver
        </button>
      </div>

      @if (agent) {
        <div class="bg-gray-800 rounded-lg shadow-lg p-6 mb-6 border border-gray-700">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 class="text-lg font-semibold text-gray-400 mb-2">Información del Agente</h3>
              <p class="text-white text-xl mb-2">{{ agent.nombre }}</p>
              <p class="text-gray-400 mb-2">{{ agent.rol }}</p>
              <span 
                class="inline-block px-3 py-1 text-sm font-medium rounded-full mb-4"
                [class]="agent.estado === 'Activo' ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'">
                {{ agent.estado }}
              </span>
            </div>
            
            <div>
              <h3 class="text-lg font-semibold text-gray-400 mb-4">Acciones</h3>
              <div class="flex space-x-2">
                <button 
                  (click)="editAgent()"
                  class="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
                  Editar agente
                </button>
                <button 
                  (click)="showAddCourseModal = true"
                  class="px-4 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors">
                  Agregar curso
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-semibold text-gray-400 mb-4">Cursos Asignados</h3>
            
            @if (agent.cursos.length === 0) {
              <p class="text-gray-500 italic">No hay cursos asignados a este agente.</p>
            } @else {
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                @for (course of agent.cursos; track course.titulo) {
                  <div class="bg-gray-700 rounded-lg p-4 border border-gray-600">
                    <h4 class="text-white font-medium mb-2">{{ course.titulo }}</h4>
                    <p class="text-gray-400 text-sm mb-1">Duración: {{ course.duracion }}</p>
                    <p class="text-gray-400 text-sm">Nivel: {{ course.nivel }}</p>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      } @else {
        <div class="bg-gray-800 rounded-lg p-8 text-center">
          <p class="text-gray-400">Agente no encontrado</p>
        </div>
      }

      <!-- Modal para agregar curso -->
      @if (showAddCourseModal) {
        <app-modal 
          title="Agregar Nuevo Curso" 
          (close)="showAddCourseModal = false"
          (confirm)="addCourse()">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Título del curso</label>
              <input 
                type="text" 
                [(ngModel)]="newCourse.titulo"
                class="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Duración</label>
              <input 
                type="text" 
                [(ngModel)]="newCourse.duracion"
                class="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: 2h, 4h, 30min">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-1">Nivel</label>
              <select 
                [(ngModel)]="newCourse.nivel"
                class="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="básico">Básico</option>
                <option value="intermedio">Intermedio</option>
                <option value="avanzado">Avanzado</option>
              </select>
            </div>
          </div>
        </app-modal>
      }
    </div>
  `
})
export class AgentDetailComponent implements OnInit {
  agent: Agent | null = null;
  showAddCourseModal = false;
  newCourse: Course = { titulo: '', duracion: '', nivel: 'básico' };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private agentService: AgentService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.agentService.getAgentById(id).subscribe(agent => {
      this.agent = agent || null;
    });
  }

  goBack() {
    this.router.navigate(['/agents']);
  }

  editAgent() {
    if (this.agent) {
      this.router.navigate(['/agents', this.agent.id, 'edit']);
    }
  }

  addCourse() {
    if (this.agent && this.newCourse.titulo) {
      this.agentService.addCourseToAgent(this.agent.id, { ...this.newCourse }).subscribe(() => {
        this.showAddCourseModal = false;
        this.newCourse = { titulo: '', duracion: '', nivel: 'básico' };
        this.notificationService.showToast('Curso agregado correctamente', 'success');
      });
    }
  }
}