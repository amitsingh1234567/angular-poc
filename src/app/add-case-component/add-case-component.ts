import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-case-component',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-case-component.html',
  styleUrl: './add-case-component.scss'
})
export class AddCaseComponent {
  caseForm: FormGroup;

  // Page title
  title = 'Add New Case';

  // Form labels and placeholders
  formLabels = {
    caseName: 'Case Name',
    caseDescription: 'Case Description',
    priority: 'Priority',
    category: 'Category',
    assignee: 'Assignee',
    watchers: 'Watchers'
  };

  placeholders = {
    caseName: 'Enter case name',
    caseDescription: 'Enter case description',
    assignee: 'Enter assignee name',
    watchers: 'Enter watcher names (comma separated)'
  };

  // Dropdown options
  priorityOptions = [
    { value: '', label: 'Select priority' },
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' }
  ];

  categoryOptions = [
    { value: '', label: 'Select category' },
    { value: 'bug', label: 'Bug' },
    { value: 'feature', label: 'Feature' },
    { value: 'improvement', label: 'Improvement' },
    { value: 'documentation', label: 'Documentation' },
    { value: 'other', label: 'Other' }
  ];

  // Button labels
  buttonLabels = {
    submit: 'Submit',
    reset: 'Reset'
  };

  // Error messages
  errorMessages = {
    required: (fieldName: string) => `${fieldName} is required`
  };

  constructor(private fb: FormBuilder) {
    this.caseForm = this.fb.group({
      caseName: ['', Validators.required],
      caseDescription: ['', Validators.required],
      priority: ['', Validators.required],
      category: ['', Validators.required],
      assignee: ['', Validators.required],
      watchers: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.caseForm.valid) {
      console.log('Form submitted:', this.caseForm.value);
      // Handle form submission logic here
    } else {
      console.log('Form is invalid');
      this.markFormGroupTouched(this.caseForm);
    }
  }

  markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  getFormControl(controlName: string) {
    return this.caseForm.get(controlName);
  }
}
