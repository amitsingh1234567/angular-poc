import { Component, effect, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedDataService } from '../shared-data/shared-data.service';

@Component({
  selector: 'app-component-b',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './component-b.component.html',
  styleUrl: './component-b.component.scss'
})
export class ComponentBComponent {
  updateLogs = signal<{time: string, message: string}[]>([]);
  lastUpdate = signal<Date>(new Date());

  // Computed properties to expose shared data through component
  counter = computed(() => this.sharedDataService.counter);
  message = computed(() => this.sharedDataService.message);
  user = computed(() => this.sharedDataService.user);
  items = computed(() => this.sharedDataService.items);
  counterStatus = computed(() => this.sharedDataService.counterStatus());
  messageLength = computed(() => this.sharedDataService.messageLength());
  itemsCount = computed(() => this.sharedDataService.itemsCount());
  userStatus = computed(() => this.sharedDataService.userStatus());

  constructor(public sharedDataService: SharedDataService) {
    // Effects to automatically detect and log changes
    // effect(() => {
    //   const counter = sharedDataService.counter;
    //   this.logUpdate(`Counter changed to ${counter}`);
    //   this.updateLastUpdate();
    //   console.log('🔵 Component B: Detected counter change:', counter);
    // });

    // effect(() => {
    //   const message = sharedDataService.message;
    //   this.logUpdate(`Message updated: "${message}"`);
    //   this.updateLastUpdate();
    //   console.log('🔵 Component B: Detected message change:', message);
    // });

    // effect(() => {
    //   const user = sharedDataService.user;
    //   this.logUpdate(`User changed: ${user.name} (${user.status})`);
    //   this.updateLastUpdate();
    //   console.log('🔵 Component B: Detected user change:', user);
    // });

    // effect(() => {
    //   const items = sharedDataService.items;
    //   this.logUpdate(`Items updated: ${items.length} total`);
    //   this.updateLastUpdate();
    //   console.log('🔵 Component B: Detected items change:', items);
    // });
  }

  // Computed properties for template
  lastUpdateTime(): string {
    return this.lastUpdate().toLocaleTimeString();
  }

  wordCount(): number {
    return this.message().split(' ').filter(word => word.length > 0).length;
  }

  userStatusEmoji(): string {
    const status = this.user().status;
    switch(status) {
      case 'online': return '🟢';
      case 'offline': return '🔴';
      case 'away': return '🟡';
      case 'busy': return '🔵';
      default: return '⚪';
    }
  }

  // Helper methods
  private logUpdate(message: string): void {
    const now = new Date();
    this.updateLogs.update(logs => [...logs, {
      time: now.toLocaleTimeString(),
      message
    }]);
  }

  private updateLastUpdate(): void {
    this.lastUpdate.set(new Date());
  }
}
