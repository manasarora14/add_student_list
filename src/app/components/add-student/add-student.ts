import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-student.html',
  styleUrl: './add-student.css',
})
export class AddStudent {
  studentForm: FormGroup;
  classes = ['6', '7', '8', '9'];
  subjects = ['Mathematics', 'Science', 'English', 'Social Studies', 'Computer Science'];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router
  ) {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(5)]],
      class: ['', Validators.required],
      gender: ['', Validators.required],
      hasHobby: [false],
      hobby: [''],
      favoriteSubject: [''],
    });
  }

  get name() {
    return this.studentForm.get('name');
  }

  get classControl() {
    return this.studentForm.get('class');
  }

  get hasHobby() {
    return this.studentForm.get('hasHobby')?.value;
  }

  get selectedClass(): string {
    return this.classControl?.value;
  }

  onSubmit() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const formValue = this.studentForm.value;

    this.studentService.addStudent({
      name: formValue.name,
      class: formValue.class,
      gender: formValue.gender,
      hasHobby: formValue.hasHobby,
      hobby: formValue.hasHobby ? formValue.hobby : '',
      favoriteSubject: formValue.favoriteSubject,
    });

    // Redirect to home page (students list)
    this.router.navigate(['/home']);
  }
}
