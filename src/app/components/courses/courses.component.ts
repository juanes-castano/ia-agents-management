import { Component, OnInit } from '@angular/core';
import { AgentService } from '../../services/agent.service';
import { Agent, Course } from '../../models/agent.model';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [],
  template: `
    <div>
      <div class="mb-6">
        <h2 class="text-2xl font-bold text-white">Todos los Cursos</h2>
        <p class="text-gray-400 mt-2">Lista de todos los cursos asignados a los agentes</p>
      </div>

      <div class="bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-700">
        @if (allCourses.length === 0) {
          <p class="text-gray-500 italic">No hay cursos registrados.</p>
        } @else {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (course of allCourses; track course.titulo + $index) {
              <div class="bg-gray-700 rounded-lg p-4 border border-gray-600">
                <h3 class="text-white font-medium text-lg mb-2">{{ course.titulo }}</h3>
                <p class="text-gray-400 text-sm mb-1">Duración: {{ course.duracion }}</p>
                <p class="text-gray-400 text-sm mb-3">Nivel: {{ course.nivel }}</p>
                <p class="text-gray-500 text-xs">Asignado a: {{ course.agentName }}</p>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class CoursesComponent implements OnInit {
  allCourses: (Course & { agentName: string })[] = [];

  constructor(private agentService: AgentService) {}

  ngOnInit() {
    this.agentService.getAgents().subscribe(agents => {
      this.allCourses = agents.flatMap(agent => 
        agent.cursos.map(course => ({
          ...course,
          agentName: agent.nombre
        }))
      );
    });
  }
}