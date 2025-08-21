import { Agent } from '../models/agent.model';

export const AGENTS: Agent[] = [
  {
    id: 1,
    nombre: "Agente alpha",
    rol: "Asistente de ventas",
    estado: "Activo",
    cursos: [
      { titulo: "ventas IA", duracion: "2h", nivel: "basico" }
    ]
  },
  {
    id: 2,
    nombre: "Agente beta",
    rol: "tutor virtual",
    estado: "Inactivo",
    cursos: [
      { titulo: "ventas soft", duracion: "4h", nivel: "intermedio" }
    ]
  },
];