import { Component, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentAComponent } from '../component-a/component-a.component';
import { ComponentBComponent } from '../component-b/component-b.component';
import { SharedDataService } from '../shared-data/shared-data.service';
import { HighlightDirective } from '../directive/highlight.directive';
import { ColorDirective } from '../directive/color.directive';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-signal-demo',
  standalone: true,
  imports: [CommonModule, ComponentAComponent, ComponentBComponent, HighlightDirective, ColorDirective],
  template: `
    <div class="demo-container">
      <h1 appHighlight>🔄 Signal Auto-Update Demo</h1>
      <p [appColor]="'pink'">Blue Text</p>

      <p [appColor]="'green'">Green Text</p>
      <button appColor>
  Save
</button>      

      <div class="demo-description">
        <h2>How it works:</h2>
        <ul>
          <li>🟢 <strong>Component A</strong> - Updates shared data using the service</li>
          <li>🔵 <strong>Component B</strong> - Automatically detects and displays changes</li>
          <li>📡 <strong>Shared Service</strong> - Manages signals that both components access</li>
          <li>⚡ <strong>Effects</strong> - Auto-run when signals change, no manual refresh needed</li>
        </ul>
        
        <div class="instructions">
          <h3>🧪 Try this:</h3>
          <ol>
            <li>Change data in Component A (left side)</li>
            <li>Watch Component B (right side) update automatically</li>
            <li>Check browser console for effect logs</li>
            <li>See the update log in Component B</li>
          </ol>
        </div>
      </div>

      <div class="components-grid">
        <div class="component-wrapper">
          <h3>🟢 Component A (Data Source)</h3>
          <app-component-a></app-component-a>
        </div>
        
        <div class="component-wrapper">
          <h3>🔵 Component B (Auto-Updates)</h3>
          <app-component-b></app-component-b>
        </div>
      </div>

      <div class="service-info">
        <h3>📡 SharedDataService</h3>
        <div class="service-stats">
          <p>🔧 This service provides shared signals that both components access:</p>
          <ul>
            <li><strong>Counter:</strong> {{ sharedDataService.counter }}</li>
            <li><strong>Message:</strong> "{{ sharedDataService.message }}"</li>
            <li><strong>User:</strong> {{ sharedDataService.user.name }} ({{ sharedDataService.user.status }})</li>
            <li><strong>Items:</strong> {{ sharedDataService.items.length }} items</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .demo-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    h1 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 30px;
      font-size: 2.5em;
    }
    .demo-description {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 12px;
      margin-bottom: 30px;
      border-left: 5px solid #6c757d;
    }
    .demo-description h2 {
      color: #495057;
      margin-bottom: 15px;
    }
    .demo-description ul {
      margin: 15px 0;
      padding-left: 20px;
    }
    .demo-description li {
      margin: 8px 0;
      font-size: 16px;
    }
    .instructions {
      margin-top: 20px;
      padding: 15px;
      background: #e9ecef;
      border-radius: 8px;
    }
    .instructions h3 {
      color: #495057;
      margin-bottom: 10px;
    }
    .instructions ol {
      margin: 10px 0;
      padding-left: 20px;
    }
    .instructions li {
      margin: 5px 0;
    }
    .components-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      margin-bottom: 30px;
    }
    .component-wrapper {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 12px;
      border: 2px solid #dee2e6;
    }
    .component-wrapper h3 {
      text-align: center;
      margin-bottom: 15px;
      color: #495057;
    }
    .service-info {
      background: #fff3cd;
      padding: 20px;
      border-radius: 12px;
      border: 2px solid #ffc107;
    }
    .service-info h3 {
      color: #856404;
      margin-bottom: 15px;
    }
    .service-stats {
      background: white;
      padding: 15px;
      border-radius: 8px;
    }
    .service-stats p {
      margin-bottom: 10px;
      color: #856404;
    }
    .service-stats ul {
      margin: 10px 0;
      padding-left: 20px;
    }
    .service-stats li {
      margin: 5px 0;
      color: #495057;
    }
    
    /* Component box styles (inherited from child components) */
    :host ::ng-deep .component-box {
      padding: 20px;
      border-radius: 12px;
      margin: 10px 0;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    :host ::ng-deep .data-section {
      margin: 20px 0;
      padding: 15px;
      background: rgba(255,255,255,0.8);
      border-radius: 8px;
    }
    
    :host ::ng-deep .data-section h4 {
      margin-bottom: 10px;
      color: #495057;
    }
    
    @media (max-width: 768px) {
      .components-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .demo-container {
        padding: 10px;
      }
      
      h1 {
        font-size: 2em;
      }
    }
  `]
})
export class SignalDemoComponent {
  constructor(public sharedDataService: SharedDataService) { 

    effect(() => {
      console.log('Effect triggered: Counter is now', this.number());
    })

  }
  number = signal(0);

  // ngOnInit(): void {
  //   interval(1000).subscribe(val => {
  //     console.log(val);
  //   });
  // }

  
}
