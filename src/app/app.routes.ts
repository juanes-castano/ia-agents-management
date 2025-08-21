import { Routes } from '@angular/router';
import { AgentListComponent } from './components/agents/agent-list/agent-list.component';
import { AgentDetailComponent } from './components/agents/agent-detail/agent-detail.component';
import { AgentFormComponent } from './components/agents/agent-form/agent-form.component';
import { CoursesComponent } from './components/courses/courses.component';

export const routes: Routes = [
  { path: '', redirectTo: '/agents', pathMatch: 'full' },
  { path: 'agents', component: AgentListComponent },
  { path: 'agents/new', component: AgentFormComponent },
  { path: 'agents/:id', component: AgentDetailComponent },
  { path: 'agents/:id/edit', component: AgentFormComponent },
  { path: 'courses', component: CoursesComponent },
  { path: '**', redirectTo: '/agents' }
];