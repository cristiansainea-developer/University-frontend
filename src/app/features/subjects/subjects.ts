// src/app/features/subjects/pages/subjects.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubjectService } from '../../../../src/app/core/services/subject.service';
import { EnrollmentService } from '../../../../src/app/core/services/enrollment.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subjects-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './subjects.html',
  styleUrls: ['./subjects.scss']
})
export class Subjects implements OnInit {
  subjects: any[] = [];
  loading = false;
  enrolling = false; // para bloquear botones mientras se hace la inscripción
  error: string | null = null;

  constructor(
    private subjectService: SubjectService,
    private enrollmentService: EnrollmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSubjects();
  }

  loadSubjects() {
    this.loading = true;
    this.error = null;
    this.subjectService.getAll().subscribe({
      next: (data) => {
        this.subjects = data ?? [];
        console.log(data)
      },
      error: (err) => {
        console.error(err);
        this.error = 'Error al cargar las materias.';
      },
      complete: () => (this.loading = false)
    });
  }

  async onEnrollSingle(subjectId: number) {
    // Pedimos el id del estudiante (ejemplo simple). Puedes sustituir por selector de estudiantes.
    const raw = prompt('Ingrese el ID del estudiante para inscribir en esta materia:');
    if (!raw) return;
    const studentId = Number(raw);
    if (!Number.isInteger(studentId) || studentId <= 0) {
      alert('ID de estudiante inválido.');
      return;
    }

    this.enrolling = true;
    this.enrollmentService.enrollStudent(studentId, [subjectId]).subscribe({
      next: () => {
        alert('Inscripción realizada correctamente.');
        // opcional: recargar lista de inscripciones del estudiante
      },
      error: (err) => {
        console.error(err);
        alert('Error al inscribir: ' + (err?.message ?? 'detalle en consola'));
      },
      complete: () => (this.enrolling = false)
    });
  }

  async onEnrollMultiple() {
    // ejemplo: permitir seleccionar varias materias e inscribir al mismo alumno
    const rawStudent = prompt('Ingrese el ID del estudiante para inscribir en las materias seleccionadas:');
    if (!rawStudent) return;
    const studentId = Number(rawStudent);
    if (!Number.isInteger(studentId) || studentId <= 0) {
      alert('ID de estudiante inválido.');
      return;
    }

    // pedimos ids separados por coma
    const raw = prompt('Ingrese los IDs de las materias separados por comas (ej: 1,3,5):');
    if (!raw) return;
    const ids = raw.split(',').map(s => Number(s.trim())).filter(n => Number.isInteger(n) && n > 0);
    if (ids.length === 0) {
      alert('No se ingresaron materias válidas.');
      return;
    }
    if (ids.length > 3) {
      alert('Máximo 3 materias por estudiante.');
      return;
    }

    this.enrolling = true;
    this.enrollmentService.enrollStudent(studentId, ids).subscribe({
      next: () => alert('Inscripciones creadas correctamente.'),
      error: (err) => {
        console.error(err);
        alert('Error al inscribir: ' + (err?.message ?? 'detalle en consola'));
      },
      complete: () => (this.enrolling = false)
    });
  }
}
