import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = [
    {
      id: 1,
      name: 'Manas Arora',
      class: '8',
      gender: 'Male',
      hasHobby: true,
      hobby: 'Cricket',
      favoriteSubject: 'Mathematics',
    },
    {
      id: 2,
      name: 'Medhansh Arora',
      class: '6',
      gender: 'Female',
      hasHobby: false,
      hobby: '',
      favoriteSubject: 'Science',
    },
  ];

  private nextId = 3;

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const newStudent: Student = {
      ...student,
      id: this.nextId++,
    };
    this.students.push(newStudent);
  }
}
