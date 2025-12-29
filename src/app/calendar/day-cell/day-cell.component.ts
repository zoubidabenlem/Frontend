import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CalendarDay } from '../../models/CalendarDay.model';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-day-cell',
  templateUrl: './day-cell.component.html',
  styleUrls: ['./day-cell.component.css']
})
export class DayCellComponent {
  @Input() day!: CalendarDay;
  @Output() appointmentClicked = new EventEmitter<Appointment>();

  // Calculate contrasting text color based on background color
  getContrastColor(hexColor?: string): string {
    // Default background color if none provided
    const color = hexColor || '#2C87F2';

    // Convert hex to RGB
    const r = parseInt(color.substring(1, 3), 16);
    const g = parseInt(color.substring(3, 5), 16);
    const b = parseInt(color.substring(5, 7), 16);

    // Calculate luminance (perceived brightness)
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Return black for light colors, white for dark colors
    return luminance > 0.5 ? '#000000' : '#FFFFFF';
  }

  // Handle appointment click
  viewAppointment(appointment: Appointment): void {
    this.appointmentClicked.emit(appointment);
  }
}
