import { Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedDataService } from '../shared-data/shared-data.service';

@Component({
  selector: 'app-component-a',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './component-a.component.html',
  styleUrl: './component-a.component.scss'
})
export class ComponentAComponent {
  name = signal('John Doe');
  nameTrigger = computed(() => this.name());
  constructor(public sharedDataService: SharedDataService) {
    console.log(this.nameTrigger());
    effect(() => {
      console.log('🟢 Component A: Name changed to', this.nameTrigger());
    });
    // Effects to log changes in Component A
    // effect(() => {
    //   console.log('🟢 Component A: Counter changed to', sharedDataService.counter);
    // });

    // effect(() => {
    //   console.log('🟢 Component A: Message changed to', sharedDataService.message);
    // });

    // effect(() => {
    //   console.log('🟢 Component A: User changed to', sharedDataService.user);
    // });

    // effect(() => {
    //   console.log('🟢 Component A: Items changed, count:', sharedDataService.items.length);
    // });
  }

  increment(): void {
    this.sharedDataService.incrementCounter();
  }

  decrement(): void {
    this.sharedDataService.decrementCounter();
  }

  reset(): void {
    this.sharedDataService.resetCounter();
  }

  updateMessage(message: string): void {
    this.sharedDataService.updateMessage(message);
  }

  updateUserName(name: string): void {
    this.sharedDataService.updateUser(name, this.sharedDataService.user.status);
  }

  updateUserStatus(status: string): void {
    this.sharedDataService.updateUser(this.sharedDataService.user.name, status);
  }

  addItem(item: string): void {
    if (item.trim()) {
      this.sharedDataService.addItem(item);
    }
  }

  removeItem(index: number): void {
    this.sharedDataService.removeItem(index);
  }

  resetAll(): void {
    this.sharedDataService.resetAll();
  }
  
  updateName(): void {
    this.name.update(name => 'Greetings!');
  }
}
