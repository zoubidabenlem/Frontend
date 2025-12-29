import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MonthCalendar } from '../models/MonthCalendar.model';
import { Appointment } from '../models/appointment.model';

@Injectable({
  providedIn: 'root'
})
export class CalendarService {
  private apiUrl = 'http://localhost:8080/api/v1';

  constructor(private http: HttpClient) {}

  getCurrentMonth(): Observable<MonthCalendar> {
    return this.http.get<MonthCalendar>(`${this.apiUrl}/calendar/current`);
  }

  getMonth(year: number, month: number): Observable<MonthCalendar> {
    return this.http.get<MonthCalendar>(`${this.apiUrl}/calendar/${year}/${month}`);
  }
}
