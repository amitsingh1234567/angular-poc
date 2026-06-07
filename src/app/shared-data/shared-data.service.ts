import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedDataService {
  // Shared signals - all components will access these
  private sharedCounter = signal<number>(0);
  private sharedMessage = signal<string>('Initial shared message');
  private sharedItems = signal<string[]>(['Item 1', 'Item 2', 'Item 3']);
  private sharedUser = signal<{name: string, status: string}>({name: 'Guest', status: 'offline'});

  // Computed signals
  readonly counterStatus = computed(() => {
    const count = this.sharedCounter();
    if (count === 0) return 'No clicks yet';
    if (count < 5) return 'Getting started';
    if (count < 10) return 'Making progress';
    return 'Very active!';
  });

  readonly messageLength = computed(() => this.sharedMessage().length);
  readonly itemsCount = computed(() => this.sharedItems().length);
  readonly userStatus = computed(() => {
    const user = this.sharedUser();
    return `${user.name} is ${user.status}`;
  });

  // Getters for components
  get counter(): number {
    return this.sharedCounter();
  }

  get message(): string {
    return this.sharedMessage();
  }

  get items(): string[] {
    return this.sharedItems();
  }

  get user(): {name: string, status: string} {
    return this.sharedUser();
  }

  // Methods to update shared data
  incrementCounter(): void {
    this.sharedCounter.update(current => current + 1);
  }

  decrementCounter(): void {
    this.sharedCounter.update(current => Math.max(0, current - 1));
  }

  resetCounter(): void {
    this.sharedCounter.set(0);
  }

  updateMessage(newMessage: string): void {
    this.sharedMessage.set(newMessage);
  }

  addItem(item: string): void {
    this.sharedItems.update(current => [...current, item]);
  }

  removeItem(index: number): void {
    this.sharedItems.update(current => current.filter((_, i) => i !== index));
  }

  updateUser(name: string, status: string): void {
    this.sharedUser.set({ name, status });
  }

  // Reset all data
  resetAll(): void {
    this.sharedCounter.set(0);
    this.sharedMessage.set('Initial shared message');
    this.sharedItems.set(['Item 1', 'Item 2', 'Item 3']);
    this.sharedUser.set({name: 'Guest', status: 'offline'});
  }
}
