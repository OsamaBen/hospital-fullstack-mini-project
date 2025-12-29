import {Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {Doctor} from "../models/models";

@Injectable({ providedIn: 'root' })
export class DoctorService {

  constructor(private http: HttpClient) {}

  listOfDoctors(specialtyId?: number) {
    const url = specialtyId ? `/api/doctors?specialtyId=${specialtyId}` : '/api/doctors';
    return this.http.get<Doctor[]>(url);
  }
}
