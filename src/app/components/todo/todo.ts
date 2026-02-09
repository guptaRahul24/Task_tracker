import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Todo, TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
})
export class TodoComponent {
  todos: Todo[] = [];
  newTask = '';

  constructor(private todoService: TodoService) {
    this.todos = this.todoService.getTodos();
  }

  addTask() {
    if (!this.newTask.trim()) return;

    this.todos.push({
      id: Date.now(),
      title: this.newTask,
      completed: false,
    });

    this.newTask = '';
    this.todoService.saveTodos(this.todos);
  }

  toggleTask(todo: Todo) {
    todo.completed = !todo.completed;
    this.todoService.saveTodos(this.todos);
  }

  deleteTask(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.todoService.saveTodos(this.todos);
  }
}
