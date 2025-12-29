export interface Specialty { id: number; name: string; }

export interface Doctor { id: number; fullName: string; specialty: Specialty; }

export interface Timeslot {
  id: number;
  startAt: string; endAt: string;
  status: 'AVAILABLE'|'RESERVED';
  doctor: { id: number }; // minimal
}
