import { Component, Input, TemplateRef, ContentChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dynamic-template-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dynamic-template-component.html',
  styleUrl: './dynamic-template-component.scss'
})
export class DynamicTemplateComponent {
  @Input() title: string = 'Dynamic Template Component';
  @Input() template: TemplateRef<any> | null = null;
  @Input() data: any = {};

  @ContentChild('customTemplatexxx', { static: false }) customTemplatey!: TemplateRef<any>;

  get templateContext() {
    return {
      $implicit: this.data,
      data: this.data
    };
  }
}
