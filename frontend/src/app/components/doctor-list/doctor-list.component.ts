import {Component, OnInit} from '@angular/core';
import {Doctor} from '../../models/models';
import {DoctorService} from '../../services/doctor.service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-doctor-list',
  standalone: true,                                      // <-- standalone component
  imports: [CommonModule],
  template: `
    <h2>Médecins disponibles</h2>
    <ul>
      @for (d of doctors; track d.id; let i = $index) {
        <li (click)="select(d)">
          {{ i + 1 }}. {{ d.fullName }} — {{ d.specialty.name }}
        </li>
      }
      @empty {
        <li>Aucun médecin disponible</li>
      }
    </ul>
  `
})
export class DoctorListComponent implements OnInit {

  doctors: Doctor[] = [];

  constructor(private svc: DoctorService) {}

  ngOnInit() { this.svc.listOfDoctors().subscribe(d => {
    this.doctors = d;
    console.log(this.doctors);
  }); }

  select(d: Doctor) { /* TODO: route vers slots du médecin */ }
}
