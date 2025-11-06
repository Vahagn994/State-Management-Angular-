import { Component, inject, OnInit } from '@angular/core';
import { Store, Select } from '@ngxs/store';
import { map, Observable } from 'rxjs';
import {AddTodo, DeleteTodo, MarkComplete, Todo, SetTodos, TodoState} from '../../store/todo.state';
import { AuthService } from '../../service/auth.service';
import { AsyncPipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzInputDirective } from 'ng-zorro-antd/input';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import {Router} from '@angular/router';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  imports: [
    NgClass,
    AsyncPipe,
    FormsModule,
    NzInputDirective,
    NzButtonComponent,
    NzPaginationModule,
  ],
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {
  newTodo: string = '';
  searchTerm: string = '';
  router = inject(Router);

  authService = inject(AuthService);
  store = inject(Store);

  todos$: Observable<Todo[]> = inject(Store).select(TodoState.getTodos);

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    this.store.dispatch(new SetTodos(todos));
  }

  addTodo() {
    if (this.newTodo.trim()) {
      this.store.dispatch(new AddTodo(this.newTodo)).subscribe(() => {
        this.newTodo = '';
      });
    }
    this.loadTodos();
  }

  deleteTodo(id: string) {
    this.store.dispatch(new DeleteTodo(id));
  }

  markComplete(id: string) {
    this.store.dispatch(new MarkComplete(id));
  }

  isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }

  logout() {
    this.authService.logout();
    this.store.dispatch(new SetTodos([]));
    this.router.navigate(['/login']);
  }

  filteredTodos(): Observable<Todo[]> {
    return this.todos$.pipe(
      map(todos => {
        return todos.filter(todo => todo.text.toLowerCase().includes(this.searchTerm.toLowerCase()));
      })
    );
  }

  trackTodoById(index: number, todo: Todo): string {
    return todo.id;
  }

}
