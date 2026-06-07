import { Routes } from '@angular/router';
import { Comp1Component } from './comp1-component/comp1-component';
import { TestComponent } from './test-component/test-component';
import { FormComponent } from './form-component/form-component';
import { NgTemplateComponent } from './ng-template-component/ng-template-component';

export const routes: Routes = [
     // {path: 'test', loadComponent: () => import('./test-component/test-component').then(comp => comp.TestComponent)
     // },
     // {path: 'form', loadComponent: () => import('./form-component/form-component').then(comp => comp.FormComponent)},
     // {path: '', redirectTo: '/dynamic-template-demo', pathMatch: 'full'},
     {path: 'ng-template', loadComponent: () => import('./ng-template-component/ng-template-component').then(comp => comp.NgTemplateComponent)},
     {path: 'rxjs-operator', loadComponent: () => import('./rxjs-operator-component/rxjs-operator-component').then(comp => comp.RxjsOperatorComponent)},
     {path: 'dynamic-template', loadComponent: () => import('./dynamic-template-component/dynamic-template-component').then(comp => comp.DynamicTemplateComponent)},
     {path: 'dynamic-template-demo', loadComponent: () => import('./dynamic-template-demo-component/dynamic-template-demo-component').then(comp => comp.DynamicTemplateDemoComponent)},
     {path: 'add-case', loadComponent: () => import('./add-case-component/add-case-component').then(comp => comp.AddCaseComponent)},
     {path: 'signal', loadComponent: () => import('./signal/signal.component').then(comp => comp.SignalComponent)},
    {path: 'signal-demo', loadComponent: () => import('./signal-demo/signal-demo.component').then(comp => comp.SignalDemoComponent)},
     // {path: '**', redirectTo: '/dynamic-template-demo'}
    ];
