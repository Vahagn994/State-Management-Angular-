import {State, Action, StateContext, Selector} from '@ngxs/store';

export class AddTodo {
  static readonly type = '[Todo] Add';
  constructor(public text: string) {}
}

export class DeleteTodo {
  static readonly type = '[Todo] Delete';
  constructor(public id: string) {}
}

export class MarkComplete {
  static readonly type = '[Todo] Mark Complete';
  constructor(public id: string) {}
}

export class SetTodos {
  static readonly type = '[Todo] Set Todos';
  constructor(public todos: Todo[]) {}
}

export interface Todo {
  id: string;
  text: string;
  status: 'active' | 'completed';
}

@State<Todo[]>({
  name: 'todos',
  defaults: []
})
export class TodoState {

  @Selector()
  static getTodos(state: Todo[]): Todo[] {
    return state;
  }

  @Action(AddTodo)
  addTodo(ctx: StateContext<Todo[]>, action: AddTodo) {
    const state = ctx.getState();
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: action.text,
      status: 'active'
    };

    const updatedTodos = [...state, newTodo];
    ctx.setState(updatedTodos);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
  }

  @Action(DeleteTodo)
  deleteTodo(ctx: StateContext<Todo[]>, action: DeleteTodo) {
    const updatedTodos = ctx.getState().filter(todo => todo.id !== action.id);
    ctx.setState(updatedTodos);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
  }

  @Action(MarkComplete)
  markComplete(ctx: StateContext<Todo[]>, action: MarkComplete) {
    const updatedTodos = ctx.getState().map((todo: any) =>
      todo.id === action.id ? { ...todo, status: 'completed' } : todo
    );
    ctx.setState(updatedTodos);
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
  }

  @Action(SetTodos)
  setTodos(ctx: StateContext<Todo[]>, action: SetTodos) {
    ctx.setState(action.todos);
  }
}
