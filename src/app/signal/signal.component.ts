import { Component, signal, computed, effect, inject, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SimpleChildComponent } from '../simple-child/simple-child.component';

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

@Component({
  selector: 'app-signal',
  standalone: true,
  imports: [CommonModule, FormsModule, SimpleChildComponent],
  templateUrl: './signal.component.html',
  styleUrls: ['./signal.component.scss']
})
export class SignalComponent {
  // Basic Signals
  private count = signal<number>(0);
  private name = signal<string>('Angular Signals');
  private isEnabled = signal<boolean>(true);
  private data = signal<string[]>(['Item 1', 'Item 2', 'Item 3']);
  
  // Object Signals
  private user = signal<User>({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    age: 25
  });
  
  // Array of Objects Signals
  private todos = signal<Todo[]>([
    { id: 1, title: 'Learn Angular Signals', completed: false, priority: 'high' },
    { id: 2, title: 'Build a demo app', completed: true, priority: 'medium' },
    { id: 3, title: 'Write documentation', completed: false, priority: 'low' }
  ]);
  
  // Computed Signals
  readonly doubledCount = computed(() => this.count() * 2);
  readonly greeting = computed(() => `Hello, ${this.name()}!`);
  readonly isAdult = computed(() => this.user().age >= 18);
  readonly completedTodos = computed(() => this.todos().filter(todo => todo.completed));
  readonly pendingTodos = computed(() => this.todos().filter(todo => !todo.completed));
  readonly todoStats = computed(() => ({
    total: this.todos().length,
    completed: this.completedTodos().length,
    pending: this.pendingTodos().length,
    completionRate: this.todos().length > 0 ? (this.completedTodos().length / this.todos().length) * 100 : 0
  }));
  
  // Complex Computed Signals
  readonly userInfo = computed(() => {
    const user = this.user();
    return `${user.name} (${user.email}) - Age: ${user.age}`;
  });
  
  readonly filteredTodos = computed(() => {
    const todos = this.todos();
    const searchTerm = this.searchTerm();
    return todos.filter(todo => {
      return todo.title.toLowerCase().includes(searchTerm.toLowerCase());
    });
  });
  
  readonly highPriorityTodos = computed(() => 
    this.todos().filter(todo => todo.priority === 'high')
  );
  
  // Simple Parent-Child Communication
  private parentMessage = signal<string>('Hello from parent');
  private parentCounter = signal<number>(0);
  private messagesFromChild = signal<string[]>([]);
  private countersFromChild = signal<number[]>([]);
  
  // Writable Signals with Methods
  private searchTerm = signal<string>('');
  private selectedPriority = signal<'all' | 'low' | 'medium' | 'high'>('all');
  
  // Signal for demonstration
  private counter = signal<number>(0);
  private message = signal<string>('Initial message');
  
  constructor() {
    // Effects for side effects
    effect(() => {
      console.log('Count changed:', this.count());
    });
    
    effect(() => {
      console.log('User changed:', this.user());
    });
    
    effect(() => {
      console.log('Todo stats:', this.todoStats());
    });
    
    // Effects for Parent-Child Communication
    effect(() => {
      const message = this.parentMessage();
      console.log('🔵 Parent message changed:', message);
      if (message.includes('urgent')) {
        console.log('🚨 URGENT message detected in parent!');
      }
    });
    
    effect(() => {
      const counter = this.parentCounter();
      console.log('🔵 Parent counter changed:', counter);
      if (counter > 10) {
        console.log('📈 Parent counter exceeded 10!');
      }
    });
    
    effect(() => {
      const childMessages = this.messagesFromChild();
      console.log('🟢 Child messages array updated, total:', childMessages.length);
      if (childMessages.length >= 3) {
        console.log('💬 Parent received 3+ messages from child!');
      }
    });
    
    effect(() => {
      const childCounters = this.countersFromChild();
      const total = childCounters.reduce((sum, val) => sum + val, 0);
      console.log('🟢 Child counters updated, total sum:', total);
      if (total > 20) {
        console.log('🔢 Total child counters exceeded 20!');
      }
    });
  }
  
  // Getters for template access
  get countValue(): number {
    return this.count();
  }
  
  get nameValue(): string {
    return this.name();
  }
  
  get isEnabledValue(): boolean {
    return this.isEnabled();
  }
  
  get dataValue(): string[] {
    return this.data();
  }
  
  get userValue(): User {
    return this.user();
  }
  
  get todosValue(): Todo[] {
    return this.todos();
  }
  
  get searchTermValue(): string {
    return this.searchTerm();
  }
  
  get selectedPriorityValue(): string {
    return this.selectedPriority();
  }
  
  get parentMessageValue(): string {
    return this.parentMessage();
  }
  
  get parentCounterValue(): number {
    return this.parentCounter();
  }
  
  get messagesFromChildValue(): string[] {
    return this.messagesFromChild();
  }
  
  get countersFromChildValue(): number[] {
    return this.countersFromChild();
  }
  
  get counterValue(): number {
    return this.counter();
  }
  
  get messageValue(): string {
    return this.message();
  }
  
  get filteredTodosValue(): Todo[] {
    return this.filteredTodos();
  }
  
  // Basic Signal Operations
  incrementCount(): void {
    this.count.update(current => current + 1);
  }
  
  decrementCount(): void {
    this.count.update(current => Math.max(0, current - 1));
  }
  
  resetCount(): void {
    this.count.set(0);
  }
  
  updateName(newName: string): void {
    this.name.set(newName);
  }
  
  toggleEnabled(): void {
    this.isEnabled.update(current => !current);
  }
  
  // Array Signal Operations
  addItem(item: string): void {
    this.data.update(current => [...current, item]);
  }
  
  removeItem(index: number): void {
    this.data.update(current => current.filter((_, i) => i !== index));
  }
  
  updateItem(index: number, newItem: string): void {
    this.data.update(current => 
      current.map((item, i) => i === index ? newItem : item)
    );
  }
  
  // Object Signal Operations
  updateUser(field: keyof User, value: any): void {
    this.user.update(current => ({ ...current, [field]: value }));
  }

  parseAge(value: string): number {
    return Number.parseInt(value, 10) || 0;
  }
  
  resetUser(): void {
    this.user.set({
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      age: 25
    });
  }
  
  // Todo Operations
  addTodo(title: string, priority: 'low' | 'medium' | 'high'): void {
    if (!title.trim()) return;
    const newTodo: Todo = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      priority
    };
    this.todos.update(current => [...current, newTodo]);
  }

  addTodoFromInputs(title: string, priority: string): void {
    this.addTodo(title, priority as 'low' | 'medium' | 'high');
  }
  
  toggleTodo(id: number): void {
    this.todos.update(current =>
      current.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }
  
  updateTodoTitle(id: number, newTitle: string): void {
    this.todos.update(current =>
      current.map(todo =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  }
  
  updateTodoPriority(id: number, newPriority: string): void {
    this.todos.update(current =>
      current.map(todo =>
        todo.id === id ? { ...todo, priority: newPriority as 'low' | 'medium' | 'high' } : todo
      )
    );
  }
  
  deleteTodo(id: number): void {
    this.todos.update(current => current.filter(todo => todo.id !== id));
  }
  
  clearCompleted(): void {
    this.todos.update(current => current.filter(todo => !todo.completed));
  }
  
  markAllCompleted(): void {
    this.todos.update(current =>
      current.map(todo => ({ ...todo, completed: true }))
    );
  }
  
  // Search and Filter Operations
  updateSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }
  
  updateSelectedPriority(priority: 'all' | 'low' | 'medium' | 'high'): void {
    this.selectedPriority.set(priority);
  }
  
  // Complex Operations
  bulkUpdateTodos(ids: number[], updates: Partial<Todo>): void {
    this.todos.update(current =>
      current.map(todo =>
        ids.includes(todo.id) ? { ...todo, ...updates } : todo
      )
    );
  }
  
  reorderTodos(fromIndex: number, toIndex: number): void {
    this.todos.update(current => {
      const newTodos = [...current];
      const [moved] = newTodos.splice(fromIndex, 1);
      newTodos.splice(toIndex, 0, moved);
      return newTodos;
    });
  }
  
  // Simple Parent-Child Communication Methods
  updateParentMessage(message: string): void {
    this.parentMessage.set(message);
  }
  
  updateParentCounter(counter: number): void {
    this.parentCounter.set(counter);
  }
  
  onMessageFromChild(message: string): void {
    this.messagesFromChild.update(current => [...current, message]);
    console.log('Parent received message from child:', message);
  }
  
  onCounterFromChild(counter: number): void {
    this.countersFromChild.update(current => [...current, counter]);
    console.log('Parent received counter from child:', counter);
  }
  
  clearChildData(): void {
    this.messagesFromChild.set([]);
    this.countersFromChild.set([]);
  }
  
  // Demonstration Methods
  demonstrateSignalChaining(): void {
    this.counter.set(10);
    this.message.set('Signal chaining demonstration');
  }
  
  demonstrateAsyncOperations(): void {
    setTimeout(() => {
      this.message.set('Async operation completed');
      this.counter.update(current => current + 5);
    }, 1000);
  }
  
  // Utility Methods
  logCurrentState(): void {
    console.log({
      count: this.count(),
      name: this.name(),
      isEnabled: this.isEnabled(),
      data: this.data(),
      user: this.user(),
      todos: this.todos(),
      searchTerm: this.searchTerm(),
      selectedPriority: this.selectedPriority()
    });
  }
  
  // Signal to Signal Operations
  copySignal(): void {
    const originalValue = this.count();
    this.counter.set(originalValue);
  }
  
  syncSignals(): void {
    this.name.set(this.user().name);
  }
  
  // Advanced Signal Patterns
  private loading = signal<boolean>(false);
  private error = signal<string | null>(null);
  
  get loadingValue(): boolean {
    return this.loading();
  }
  
  get errorValue(): string | null {
    return this.error();
  }
  
  simulateAsyncOperation(): void {
    this.loading.set(true);
    this.error.set(null);
    
    setTimeout(() => {
      this.loading.set(false);
      this.message.set('Async operation completed successfully');
    }, 2000);
  }
  
  simulateError(): void {
    this.loading.set(true);
    this.error.set(null);
    
    setTimeout(() => {
      this.loading.set(false);
      this.error.set('Something went wrong!');
    }, 1500);
  }
  
  clearError(): void {
    this.error.set(null);
  }
}
