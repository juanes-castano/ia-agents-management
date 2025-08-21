import { Injectable } from '@angular/core';
import { BehaviorSubject, of, Observable } from 'rxjs';
import { Agent, Course } from '../models/agent.model';
import { AGENTS } from '../data/agents.data';

@Injectable({
  providedIn: 'root'
})
export class AgentService {
  private agentsSubject = new BehaviorSubject<Agent[]>(AGENTS);
  agents$ = this.agentsSubject.asObservable();

  getAgents() {
    return this.agents$;
  }

  getAgentById(id: number) {
    const agents = this.agentsSubject.getValue();
    return of(agents.find(agent => agent.id === id));
  }

  addAgent(agent: Omit<Agent, 'id' | 'cursos'>) {
    const agents = this.agentsSubject.getValue();
    const newId = Math.max(...agents.map(a => a.id), 0) + 1;
    const newAgent: Agent = {
      ...agent,
      id: newId,
      cursos: []
    };
    this.agentsSubject.next([...agents, newAgent]);
    return of(newAgent);
  }

  updateAgent(updatedAgent: Agent) {
    const agents = this.agentsSubject.getValue();
    const index = agents.findIndex(agent => agent.id === updatedAgent.id);
    
    if (index !== -1) {
      agents[index] = updatedAgent;
      this.agentsSubject.next([...agents]);
    }
    
    return of(updatedAgent);
  }

  addCourseToAgent(agentId: number, course: Course) {
    const agents = this.agentsSubject.getValue();
    const agent = agents.find(a => a.id === agentId);
    
    if (agent) {
      agent.cursos.push(course);
      this.agentsSubject.next([...agents]);
    }
    
    return of(agent);
  }

  deleteAgent(id: number): Observable<void> {
    const agents = this.agentsSubject.getValue();
    const updatedAgents = agents.filter(agent => agent.id !== id);
    
    if (updatedAgents.length < agents.length) {
      this.agentsSubject.next(updatedAgents);
      return of();
    } else {
      return of(undefined);
    }
  }
}