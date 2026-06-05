import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Comp1Component } from './comp1-component/comp1-component';
import { Comp2Component } from './comp2-component/comp2-component';
import { Comp3Component } from './comp3-component/comp3-component';
import { FormComponent } from './form-component/form-component';
import { AddCaseComponent } from './add-case-component/add-case-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, AddCaseComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-app');
}
