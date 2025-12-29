import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DoctorListComponent} from './components/doctor-list/doctor-list.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DoctorListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('untitled');
}
