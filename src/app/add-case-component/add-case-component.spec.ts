import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { AddCaseComponent } from './add-case-component';

describe('AddCaseComponent', () => {
  let component: AddCaseComponent;
  let fixture: ComponentFixture<AddCaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, AddCaseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddCaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.caseForm.get('caseName')?.value).toBe('');
    expect(component.caseForm.get('caseDescription')?.value).toBe('');
    expect(component.caseForm.get('priority')?.value).toBe('');
    expect(component.caseForm.get('category')?.value).toBe('');
    expect(component.caseForm.get('assignee')?.value).toBe('');
    expect(component.caseForm.get('watchers')?.value).toBe('');
  });

  it('should make all fields required', () => {
    const form = component.caseForm;
    expect(form.get('caseName')?.hasError('required')).toBeTruthy();
    expect(form.get('caseDescription')?.hasError('required')).toBeTruthy();
    expect(form.get('priority')?.hasError('required')).toBeTruthy();
    expect(form.get('category')?.hasError('required')).toBeTruthy();
    expect(form.get('assignee')?.hasError('required')).toBeTruthy();
    expect(form.get('watchers')?.hasError('required')).toBeTruthy();
  });

  it('should be invalid when form is empty', () => {
    expect(component.caseForm.invalid).toBeTruthy();
  });

  it('should be valid when all fields are filled', () => {
    component.caseForm.patchValue({
      caseName: 'Test Case',
      caseDescription: 'Test Description',
      priority: 'high',
      category: 'bug',
      assignee: 'John Doe',
      watchers: 'Jane Doe'
    });
    expect(component.caseForm.valid).toBeTruthy();
  });
});
