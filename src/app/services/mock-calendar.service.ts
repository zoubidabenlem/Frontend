import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {MonthCalendar} from '../models/MonthCalendar.model';
import {Appointment, AppointmentType} from '../models/appointment.model';

@Injectable({
  providedIn: 'root'
})
export class MockCalendarService {
  private mockAppointments: Appointment[] = [
    {
      id: 1,
      title: 'Team Planning',
      description: 'Q4 Planning session',
      startTime: new Date().toISOString(),
      endTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      colorCode: '#2C87F2',
      type: AppointmentType.MEETING
    },
    {
      id: 2,
      title: 'Client Demo',
      description: 'Product demo for ABC Corp',
      startTime: new Date(Date.now() + 86400000).toISOString(),
      endTime: new Date(Date.now() + 86400000 + 1.5 * 60 * 60 * 1000).toISOString(),
      colorCode: '#2ECC71',
      type: AppointmentType.REVIEW
    }
  ];

  getCurrentMonth(): Observable<MonthCalendar> {
    return of(this.generateMockCalendar());
  }

  getMonth(year: number, month: number): Observable<MonthCalendar> {
    return of(this.generateMockCalendar(year, month));
  }

  private generateMockCalendar(year?: number, month?: number): MonthCalendar {
    const date = new Date();
    const currentYear = year || date.getFullYear();
    const currentMonth = month || date.getMonth() + 1;

    const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth - 1, 1).getDay();

    const days: any[] = [];

    // Previous month days
    const prevMonthDays = firstDay;
    const prevMonth = new Date(currentYear, currentMonth - 1, 0);
    const daysInPrevMonth = prevMonth.getDate();

    for (let i = prevMonthDays - 1; i >= 0; i--) {
      const date = new Date(currentYear, currentMonth - 2, daysInPrevMonth - i);
      days.push({
        date: date,
        isCurrentMonth: false,
        isToday: false,
        appointments: []
      });
    }

    // Current month days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth - 1, day);
      const isToday = date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();

      const dayAppointments = this.mockAppointments.filter(app => {
        const appDate = new Date(app.startTime);
        return appDate.getDate() === day &&
          appDate.getMonth() === currentMonth - 1 &&
          appDate.getFullYear() === currentYear;
      });

      days.push({
        date: date,
        isCurrentMonth: true,
        isToday: isToday,
        appointments: dayAppointments
      });
    }

    // Next month days
    const totalCells = 42; // 6 weeks × 7 days
    const nextMonthDays = totalCells - days.length;

    for (let day = 1; day <= nextMonthDays; day++) {
      const date = new Date(currentYear, currentMonth, day);
      days.push({
        date: date,
        isCurrentMonth: false,
        isToday: false,
        appointments: []
      });
    }

    return {
      year: currentYear,
      month: currentMonth,
      days: days
    };
  }
}
