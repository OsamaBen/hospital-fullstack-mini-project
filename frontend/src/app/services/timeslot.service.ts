import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Timeslot} from '../models/models';

@Injectable({ providedIn: 'root' })
export class TimeslotService {

  constructor(private http: HttpClient) {
  }

  listOfTimeslots(doctorId: number) {
    return this.http.get<Timeslot[]>(`/api/doctors/${doctorId}/slots?status=AVAILABLE`);
  }
}
