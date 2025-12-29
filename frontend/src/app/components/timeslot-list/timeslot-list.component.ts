import {Component, OnInit} from '@angular/core';
import {AsyncPipe, DatePipe} from '@angular/common';
import {ActivatedRoute} from '@angular/router';
import {Timeslot} from '../../models/models';
import {TimeslotService} from '../../services/timeslot.service';
import {Observable} from 'rxjs';

@Component({
  selector: 'app-slot-list',
  imports: [
    DatePipe,
    AsyncPipe
  ],
  template: `

    <h2>Créneaux disponibles</h2>
    <ul>
      @for (s of slots$ | async; track s.id) {
        <li>
          {{ s.startAt | date:'short' }} → {{ s.endAt | date:'short' }}
          <button (click)="book(s)">Réserver</button>
        </li>
      } @empty {
        <li>Aucun créneau disponible</li>
      }
    </ul>
  `
})
export class TimeslotListComponent implements OnInit {

  slots$!: Observable<Timeslot[]>;
  doctorId!: number;

  constructor(private route: ActivatedRoute, private svc: TimeslotService) {}

  ngOnInit() {
    this.doctorId = Number(this.route.snapshot.paramMap.get('id'));
    this.slots$ = this.svc.listOfTimeslots(this.doctorId);
  }

  book(s: Timeslot) { /* TODO: action US3 */ }
}
