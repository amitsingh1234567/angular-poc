import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalComponent } from './signal.component';

describe('SignalComponent', () => {
  let component: SignalComponent;
  let fixture: ComponentFixture<SignalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.countValue).toBe(0);
    expect(component.nameValue).toBe('Angular Signals');
    expect(component.isEnabledValue).toBe(true);
    expect(component.dataValue).toEqual(['Item 1', 'Item 2', 'Item 3']);
    expect(component.userValue.name).toBe('John Doe');
  });

  it('should increment count', () => {
    component.incrementCount();
    expect(component.countValue).toBe(1);
    expect(component.doubledCount()).toBe(2);
  });

  it('should decrement count but not below zero', () => {
    component.decrementCount();
    expect(component.countValue).toBe(0);
    
    component.incrementCount();
    component.incrementCount();
    component.decrementCount();
    expect(component.countValue).toBe(1);
  });

  it('should reset count', () => {
    component.incrementCount();
    component.incrementCount();
    component.resetCount();
    expect(component.countValue).toBe(0);
  });

  it('should update name', () => {
    component.updateName('New Name');
    expect(component.nameValue).toBe('New Name');
    expect(component.greeting()).toBe('Hello, New Name!');
  });

  it('should toggle enabled state', () => {
    const initialState = component.isEnabledValue;
    component.toggleEnabled();
    expect(component.isEnabledValue).toBe(!initialState);
  });

  it('should add item to data array', () => {
    const initialLength = component.dataValue.length;
    component.addItem('New Item');
    expect(component.dataValue).toContain('New Item');
  });

  it('should remove item from data array', () => {
    const initialLength = component.dataValue.length;
    component.removeItem(0);
  });

  it('should update item in data array', () => {
    component.updateItem(0, 'Updated Item');
    expect(component.dataValue[0]).toBe('Updated Item');
  });

  it('should update user fields', () => {
    component.updateUser('name', 'Jane Doe');
    expect(component.userValue.name).toBe('Jane Doe');
    
    component.updateUser('age', 30);
    expect(component.userValue.age).toBe(30);
  });

  it('should reset user to default values', () => {
    component.updateUser('name', 'Different Name');
    component.resetUser();
    expect(component.userValue.name).toBe('John Doe');
    expect(component.userValue.email).toBe('john@example.com');
    expect(component.userValue.age).toBe(25);
  });

  it('should add todo', () => {
    const initialLength = component.todosValue.length;
    component.addTodo('New Todo', 'high');
    expect(component.todosValue[initialLength].title).toBe('New Todo');
    expect(component.todosValue[initialLength].priority).toBe('high');
    expect(component.todosValue[initialLength].completed).toBe(false);
  });

  it('should toggle todo completion', () => {
    const todo = component.todosValue[0];
    const initialCompleted = todo.completed;
    component.toggleTodo(todo.id);
    expect(component.todosValue.find(t => t.id === todo.id)?.completed).toBe(!initialCompleted);
  });

  it('should update todo title', () => {
    const todo = component.todosValue[0];
    component.updateTodoTitle(todo.id, 'Updated Title');
    expect(component.todosValue.find(t => t.id === todo.id)?.title).toBe('Updated Title');
  });

  it('should update todo priority', () => {
    const todo = component.todosValue[0];
    component.updateTodoPriority(todo.id, 'low');
    expect(component.todosValue.find(t => t.id === todo.id)?.priority).toBe('low');
  });

  it('should delete todo', () => {
    const initialLength = component.todosValue.length;
    const todoId = component.todosValue[0].id;
    component.deleteTodo(todoId);
    expect(component.todosValue.find(t => t.id === todoId)).toBeUndefined();
  });

  it('should clear completed todos', () => {
    const initialLength = component.todosValue.length;
    component.markAllCompleted();
    expect(component.todosValue.every(t => t.completed)).toBe(true);
    
    component.clearCompleted();
    expect(component.todosValue.every(t => !t.completed)).toBe(true);
  });

  it('should mark all todos as completed', () => {
    component.markAllCompleted();
    expect(component.todosValue.every(t => t.completed)).toBe(true);
  });

  it('should update search term', () => {
    component.updateSearchTerm('test');
    expect(component.searchTermValue).toBe('test');
  });

  it('should update selected priority', () => {
    component.updateSelectedPriority('high');
    expect(component.selectedPriorityValue).toBe('high');
  });

  it('should filter todos based on search term', () => {
    component.addTodo('Test Todo', 'medium');
    component.updateSearchTerm('Test');
    const filtered = component.filteredTodosValue;
    expect(filtered.every(t => t.title.toLowerCase().includes('test'))).toBe(true);
  });

  it('should compute todo stats correctly', () => {
    component.markAllCompleted();
    const stats = component.todoStats();
    expect(stats.completed).toBe(stats.total);
    expect(stats.pending).toBe(0);
    expect(stats.completionRate).toBe(100);
  });

  it('should compute user info correctly', () => {
    component.updateUser('name', 'Test User');
    component.updateUser('email', 'test@example.com');
    component.updateUser('age', 25);
    const info = component.userInfo();
    expect(info).toBe('Test User (test@example.com) - Age: 25');
  });

  it('should determine if user is adult', () => {
    component.updateUser('age', 17);
    expect(component.isAdult()).toBe(false);
    
    component.updateUser('age', 18);
    expect(component.isAdult()).toBe(true);
  });

  it('should identify high priority todos', () => {
    const highPriorityTodos = component.highPriorityTodos();
    expect(highPriorityTodos.every(t => t.priority === 'high')).toBe(true);
  });

  it('should copy signal value', () => {
    component.incrementCount();
    component.incrementCount();
    component.copySignal();
    expect(component.counterValue).toBe(component.countValue);
  });

  it('should sync signals', () => {
    component.updateUser('name', 'Synced Name');
    component.syncSignals();
    expect(component.nameValue).toBe('Synced Name');
  });

  it('should handle loading state', () => {
    component.simulateAsyncOperation();
    expect(component.loadingValue).toBe(true);
  });

  it('should handle error state', () => {
    component.simulateError();
    setTimeout(() => {
      expect(component.errorValue).toBe('Something went wrong!');
    }, 1600);
  });

  it('should clear error', () => {
    component.simulateError();
    setTimeout(() => {
      component.clearError();
      expect(component.errorValue).toBe(null);
    }, 1600);
  });

  it('should bulk update todos', () => {
    const todoIds = component.todosValue.slice(0, 2).map(t => t.id);
    component.bulkUpdateTodos(todoIds, { completed: true, priority: 'high' });
    
    todoIds.forEach(id => {
      const todo = component.todosValue.find(t => t.id === id);
      expect(todo?.completed).toBe(true);
      expect(todo?.priority).toBe('high');
    });
  });

  it('should reorder todos', () => {
    const initialFirstTodo = component.todosValue[0];
    const initialSecondTodo = component.todosValue[1];
    
    component.reorderTodos(0, 1);
    
    expect(component.todosValue[0]).toBe(initialSecondTodo);
    expect(component.todosValue[1]).toBe(initialFirstTodo);
  });
});
