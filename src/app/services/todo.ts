import { Injectable } from '@angular/core';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private key = 'todos';

  getTodos(): Todo[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  saveTodos(todos: Todo[]) {
    localStorage.setItem(this.key, JSON.stringify(todos));
  }
}
