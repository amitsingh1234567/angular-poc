import { Component, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DynamicTemplateComponent } from '../dynamic-template-component/dynamic-template-component';

@Component({
  selector: 'app-dynamic-template-demo-component',
  standalone: true,
  imports: [CommonModule, DynamicTemplateComponent],
  templateUrl: './dynamic-template-demo-component.html',
  styleUrl: './dynamic-template-demo-component.scss'
})
export class DynamicTemplateDemoComponent {
  userData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Developer',
    avatar: 'https://picsum.photos/seed/john/60/60.jpg'
  };

  productData = {
    name: 'Premium Widget##',
    price: 99.99,
    description: 'A high-quality widget with amazing features'
  };

  constructor() { }

  onClick() {
    alert('Button clicked from content projection!');
  }
}
