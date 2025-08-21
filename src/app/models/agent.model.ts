export interface Course {
  titulo: string;
  duracion: string;
  nivel: string;
}

export interface Agent {
  id: number;
  nombre: string;
  rol: string;
  estado: 'Activo' | 'Inactivo';
  cursos: Course[];
}