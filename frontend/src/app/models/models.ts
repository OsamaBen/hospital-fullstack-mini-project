export interface Specialty { id: number; name: string; }

export interface Doctor { id: number; fullName: string; specialty: Specialty; }
