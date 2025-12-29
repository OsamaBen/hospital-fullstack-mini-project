import {Component, OnInit} from '@angular/core';
import {Doctor} from '../../models/models';
import {DoctorService} from '../../services/doctor.service';
import {CommonModule} from '@angular/common';
import {Router} from '@angular/router';
import {Observable} from 'rxjs';

@Component({
  selector: 'app-doctor-list',
  standalone: true,                                      // <-- standalone component
  imports: [CommonModule],
  template: `
    <h2>Médecins disponibles</h2>
    <ul>
      @for (d of doctors$ | async; track d.id) {
        <li (click)="select(d)">{{ d.fullName }} — {{ d.specialty.name }}</li>
      } @empty {
        <li>Aucun médecin disponible</li>
      }
    </ul>
  `
})
export class DoctorListComponent implements OnInit {
  doctors$!: Observable<Doctor[]>;

  constructor(private svc: DoctorService, private router: Router) { }

  ngOnInit() {
    this.doctors$ = this.svc.listOfDoctors();
  }

  select(d: Doctor) {
    this.router.navigate(['/doctors', d.id, 'slots']);
  }
}
