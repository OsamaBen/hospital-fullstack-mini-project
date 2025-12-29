import { Routes } from '@angular/router';
import {DoctorListComponent} from './components/doctor-list/doctor-list.component';
import {TimeslotListComponent} from './components/timeslot-list/timeslot-list.component';

export const routes: Routes = [
  { path: '', component: DoctorListComponent },
  { path: 'doctors/:id/slots', component: TimeslotListComponent },
];

