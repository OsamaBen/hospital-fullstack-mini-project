import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {AsyncPipe, DatePipe} from '@angular/common';
import {ActivatedRoute} from '@angular/router';
import {Timeslot} from '../../models/models';
import {TimeslotService} from '../../services/timeslot.service';
import {Observable} from 'rxjs';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-slot-list',
  imports: [
    DatePipe,
    AsyncPipe,
    FormsModule
  ],
  template: `
    <h2>Créneaux disponibles</h2>
    <ul>
      @for (s of slots$ | async; track s.id) {
        <li>
          {{ s.startAt | date:'short' }} → {{ s.endAt | date:'short' }}
          <button (click)="openBooking(s)"
                  [class.btn-grey]="selected?.id === s.id">
            Réserver</button>
        </li>
      } @empty {
        <li>Aucun créneau disponible</li>
      }
    </ul>
    @if (selected) {
      <h3>Réserver le créneau</h3>
      <form (ngSubmit)="submit()">
        <input [(ngModel)]="patientName" name="patientName" placeholder="Nom" required />
        <input [(ngModel)]="patientEmail" name="patientEmail" placeholder="Email" />
        <button type="submit">Confirmer</button>
        <button type="button" (click)="selected = null">Annuler</button>
      </form>
    }
  `,

  styles: [`
    .btn-grey {
      background-color: #4a4a4a;
      border-color: #4a4a4a;
      color: #fff;
    }
  `]
})
export class TimeslotListComponent implements OnInit {

  slots$!: Observable<Timeslot[]>;
  doctorId!: number;
  selected?: Timeslot | null;
  patientName = '';
  patientEmail = '';

  constructor(private route: ActivatedRoute, private svc: TimeslotService, private cdrf: ChangeDetectorRef) {}

  ngOnInit() {
    this.doctorId = Number(this.route.snapshot.paramMap.get('id'));
    this.slots$ = this.svc.listOfTimeslots(this.doctorId);
  }

  openBooking(s: Timeslot) { this.selected = s; }

  submit() {
    if (!this.selected) return;
    this.svc.book(this.doctorId, this.selected.id, { patientName: this.patientName, patientEmail: this.patientEmail })
      .subscribe({
        next: () => { alert('Réservation confirmée'); this.ngOnInit(); this.selected = undefined; this.cdrf.detectChanges();},
        error: (err) => { alert(err?.error || 'Erreur de réservation'); }
      });
  }

}
