import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SubjectService } from '../../../app/core/services/subject.service';
import { EnrollmentService } from '../../../app/core/services/enrollment.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-enrollment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule // 👉 necesario para que funcione formGroup
  ],
  templateUrl: './enrollment.html',
  styleUrls: ['./enrollment.scss']
})
export class Enrollment {
  form!: FormGroup;
  subjects: any[] = [];

  constructor(
    private fb: FormBuilder,
    private enrollmentService: EnrollmentService,
    private subjectService: SubjectService
  ) {
    this.form = this.fb.group({
      studentId: ['', Validators.required],
      subjects: [[], Validators.required]
    });
  }

  ngOnInit() {
    this.subjectService.getAll().subscribe((data) => {
      this.subjects = data;
    });
  }

  enroll() {
    if (this.form.valid) {
      this.enrollmentService.enrollStudent(this.form.value.studentId,this.form.value.subjectIds).subscribe(() => {
        alert('Estudiante inscrito con éxito ');
        this.form.reset();
      });
    }
  }
}