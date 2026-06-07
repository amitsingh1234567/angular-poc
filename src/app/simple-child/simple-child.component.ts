import { Component, input, output, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-simple-child',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="child-box">
      <h3>Child Component</h3>
      
      <!-- Input from Parent -->
      <p><strong>Message from Parent:</strong> {{ parentMessage() }}</p>
      <p><strong>Counter from Parent:</strong> {{ parentCounter() }}</p>
      
      <!-- Child's Own Signal -->
      <div class="child-controls">
        <input 
          type="text" 
          [value]="childMessage" 
          (input)="updateChildMessage($any($event.target).value)"
          placeholder="Type child message"
        >
        <button (click)="incrementChildCounter()">Child Counter: {{ childCounter }}</button>
      </div>
      
      <!-- Computed Signal -->
      <p><strong>Combined Message:</strong> {{ combinedMessage() }}</p>
      
      <!-- Send to Parent -->
      <button (click)="sendMessageToParent()">Send Message to Parent</button>
      <button (click)="sendCounterToParent()">Send Counter to Parent</button>
    </div>
  `,
  styles: [`
    .child-box {
      border: 2px solid #007bff;
      padding: 20px;
      margin: 10px;
      border-radius: 8px;
      background: #f8f9fa;
    }
    h3 { color: #007bff; }
    .child-controls { margin: 15px 0; }
    input { padding: 5px; margin-right: 10px; }
    button { margin: 5px; padding: 8px 12px; }
  `]
})
export class SimpleChildComponent {
  // INPUT signals - receive data from parent
  readonly parentMessage = input<string>('Hello from parent');
  readonly parentCounter = input<number>(0);

  // Child's own signals
  private childMessageSignal = signal<string>('Hello from child');
  private childCounterSignal = signal<number>(0);

  // OUTPUT signals - send data to parent
  readonly messageToParent = output<string>();
  readonly counterToParent = output<number>();

  // Computed signal - combines parent and child data
  readonly combinedMessage = computed(() => {
    const parent = this.parentMessage();
    const child = this.childMessageSignal();
    return `${parent} ↔ ${child}`;
  });

  // Getters for template
  get childMessage(): string {
    return this.childMessageSignal();
  }

  get childCounter(): number {
    return this.childCounterSignal();
  }

  // Methods
  updateChildMessage(message: string): void {
    this.childMessageSignal.set(message);
  }

  incrementChildCounter(): void {
    this.childCounterSignal.update(current => current + 1);
  }

  sendMessageToParent(): void {
    this.messageToParent.emit(this.childMessageSignal());
  }

  sendCounterToParent(): void {
    this.counterToParent.emit(this.childCounterSignal());
  }
}
