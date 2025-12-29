import { Component, OnInit, ViewChild } from '@angular/core';
import { CalendarService } from '../../services/calendar.service';
import { AppointmentService } from '../../services/appointment.service';
import { MonthCalendar } from '../../models/MonthCalendar.model';
import { Appointment } from '../../models/appointment.model';
import { AppointmentFormComponent } from '../appointment-form/appointment-form.component';

@Component({
  selector: 'app-calendar-container',
  templateUrl: './calendar-container.component.html',
  styleUrls: ['./calendar-container.component.css']
})
export class CalendarContainerComponent implements OnInit {
  @ViewChild(AppointmentFormComponent) appointmentForm!: AppointmentFormComponent;

  currentDate = new Date();
  monthCalendar?: MonthCalendar;
  selectedDate?: Date;
  selectedAppointment?: Appointment;

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  constructor(
    private calendarService: CalendarService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    this.loadCurrentMonth();
  }

  loadCurrentMonth(): void {
    this.calendarService.getCurrentMonth().subscribe({
      next: (data) => {
        this.monthCalendar = data;
      },
      error: (error) => {
        console.error('Error loading month:', error);
        // For testing without backend, create mock data
        this.createMockCalendar();
      }
    });
  }

  loadMonth(year: number, month: number): void {
    this.calendarService.getMonth(year, month).subscribe({
      next: (data) => {
        this.monthCalendar = data;
      },
      error: (error) => {
        console.error('Error loading month:', error);
        this.createMockCalendar();
      }
    });
  }

  previousMonth(): void {
    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
    this.loadMonth(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1);
  }

  nextMonth(): void {
    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
    this.loadMonth(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1);
  }

  today(): void {
    this.currentDate = new Date();
    this.loadCurrentMonth();
  }

  onDayClick(date: Date): void {
    this.selectedDate = date;
    this.appointmentForm.openForm(date);
  }

  onAppointmentClick(appointment: Appointment): void {
    this.selectedAppointment = appointment;
    this.appointmentForm.openForm(undefined, appointment);
  }

  onAppointmentSaved(): void {
    // Refresh calendar data
    this.loadMonth(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1);
  }

  // Helper methods for template
  getDaysWithAppointments(): number {
    if (!this.monthCalendar?.days) return 0;
    return this.monthCalendar.days.filter(day =>
      day.isCurrentMonth && day.appointments && day.appointments.length > 0
    ).length;
  }

  getTotalAppointments(): number {
    if (!this.monthCalendar?.days) return 0;
    return this.monthCalendar.days.reduce((total, day) => {
      return total + (day.appointments ? day.appointments.length : 0);
    }, 0);
  }

  getTodayAppointments(): number {
    if (!this.monthCalendar?.days) return 0;
    const today = new Date();
    const todayDay = this.monthCalendar.days.find(day => {
      const dayDate = new Date(day.date);
      return dayDate.getDate() === today.getDate() &&
        dayDate.getMonth() === today.getMonth() &&
        dayDate.getFullYear() === today.getFullYear();
    });
    return todayDay ? (todayDay.appointments ? todayDay.appointments.length : 0) : 0;
  }

  // Mock data for testing without backend
  createMockCalendar(): void {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();

    const days: any[] = [];

    // Previous month days
    for (let i = 0; i < firstDay; i++) {
      const date = new Date(year, month, -i);
      days.unshift({
        date: date,
        isCurrentMonth: false,
        isToday: false,
        isSelected: false,
        appointments: []
      });
    }

    // Current month days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isToday = date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();

      days.push({
        date: date,
        isCurrentMonth: true,
        isToday: isToday,
        isSelected: false,
        appointments: this.getMockAppointmentsForDay(date)
      });
    }

    this.monthCalendar = {
      year: year,
      month: month + 1,
      days: days
    };
  }

  getMockAppointmentsForDay(date: Date): any[] {
    const appointments = [];

    if (date.getDate() === 15) {
      appointments.push({
        id: 1,
        title: 'Team Meeting',
        description: 'Weekly team sync',
        startTime: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 10, 0).toISOString(),
        endTime: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 11, 0).toISOString(),
        colorCode: '#2C87F2'
      });
    }

    if (date.getDate() === 20) {
      appointments.push({
        id: 2,
        title: 'Client Call',
        description: 'Discuss project requirements',
        startTime: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 14, 0).toISOString(),
        endTime: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 15, 0).toISOString(),
        colorCode: '#2ECC71'
      });
    }

    return appointments;
  }
}
