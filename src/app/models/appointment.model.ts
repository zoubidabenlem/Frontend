export interface Appointment {
  id?: number;
  title: string;
  description?: string;
  startTime: string; // ISO string from backend
  endTime: string;   // ISO string from backend
  location?: string;
  colorCode?: string;
  participants?: string;
  type?: AppointmentType;
}

export enum AppointmentType {
  MEETING = 'MEETING',
  CALL = 'CALL',
  REVIEW = 'REVIEW',
  TASK = 'TASK',
  OTHER = 'OTHER'
}
