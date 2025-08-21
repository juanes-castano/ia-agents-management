import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AgentService } from '../../../services/agent.service';
import { NotificationService } from '../../../services/notification.service';
import { Agent } from '../../../models/agent.model';

@Component({
  selector: 'app-agent-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div>
      <div class="mb-6 flex justify-between items-center">
        <h2 class="text-2xl font-bold text-white">{{ isEdit ? 'Editar' : 'Crear' }} Agente</h2>
        <button 
          (click)="goBack()"
          class="px-4 py-2 text-sm bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors">
          Volver
        </button>
      </div>

      <div class="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
        <form [formGroup]="agentForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-1">Nombre del agente *</label>
            <input 
              type="text" 
              formControlName="nombre"
              required
              class="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            @if (agentForm.get('nombre')?.invalid && agentForm.get('nombre')?.touched) {
              <div class="text-red-500 text-xs mt-1">
                El nombre es obligatorio.
              </div>
            }
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-1">Rol *</label>
            <input 
              type="text" 
              formControlName="rol"
              required
              class="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            @if (agentForm.get('rol')?.invalid && agentForm.get('rol')?.touched) {
              <div class="text-red-500 text-xs mt-1">
                El rol es obligatorio.
              </div>
            }
          </div>

          <div>
            <label class="flex items-center">
              <input 
                type="checkbox" 
                formControlName="estado"
                class="rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-blue-500">
              <span class="ml-2 text-sm text-gray-300">
                {{ agentForm.get('estado')?.value ? 'Activo' : 'Inactivo' }}
              </span>
            </label>
          </div>

          <div class="flex space-x-2">
            <button 
              type="submit"
              [disabled]="agentForm.invalid"
              class="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed">
              {{ isEdit ? 'Actualizar' : 'Crear' }} agente
            </button>
            <button 
              type="button"
              (click)="goBack()"
              class="px-4 py-2 text-sm bg-gray-600 hover:bg-gray-700 text-white rounded-md transition-colors">
              Cancelar
            </button>
            @if (isEdit && agentId) {
              <button 
                type="button"
                (click)="deleteAgent()"
                class="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors">
                Eliminar
              </button>
            }
          </div>
        </form>
      </div>
    </div>
  `
})
export class AgentFormComponent implements OnInit {
  agentForm!: FormGroup;
  isEdit = false;
  agentId?: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private agentService: AgentService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.agentForm = this.fb.group({
      nombre: ['', Validators.required],
      rol: ['', Validators.required],
      estado: [true]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEdit = true;
      this.agentId = Number(id);
      this.agentService.getAgentById(this.agentId).subscribe(agent => {
        if (agent) {
          this.agentForm.patchValue({
            nombre: agent.nombre,
            rol: agent.rol,
            estado: agent.estado === 'Activo'
          });
        }
      });
    }
  }

  onSubmit() {
    if (this.agentForm.valid) {
      const formValue = this.agentForm.value;
      
      if (this.isEdit && this.agentId) {
        // Para edición
        const agentToSave: Agent = {
          id: this.agentId,
          nombre: formValue.nombre,
          rol: formValue.rol,
          estado: formValue.estado ? 'Activo' : 'Inactivo',
          cursos: [] // Mantenemos los cursos existentes
        };
        
        this.agentService.updateAgent(agentToSave).subscribe(() => {
          this.notificationService.showToast('Agente actualizado correctamente', 'success');
          this.router.navigate(['/agents']);
        });
      } else {
        // Para creación
        const agentToSave: Omit<Agent, 'id'> = {
          nombre: formValue.nombre,
          rol: formValue.rol,
          estado: formValue.estado ? 'Activo' : 'Inactivo',
          cursos: []
        };
        
        this.agentService.addAgent(agentToSave).subscribe(() => {
          this.notificationService.showToast('Agente creado correctamente', 'success');
          this.router.navigate(['/agents']);
        });
      }
    }
  }

  goBack() {
    this.router.navigate(['/agents']);
  }

  deleteAgent() {
    if (this.agentId) {
      this.agentService.deleteAgent(this.agentId).subscribe(() => {
        this.notificationService.showToast('Agente eliminado correctamente', 'success');
        this.router.navigate(['/agents']);
      });
    }
  }
}