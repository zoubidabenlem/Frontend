import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Appointment, AppointmentType } from '../../models/appointment.model';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-appointment-form',
  templateUrl: './appointment-form.component.html',
  styleUrls: ['./appointment-form.component.css']
})
export class AppointmentFormComponent implements OnInit {
  @Input() selectedDate?: Date;
  @Input() appointmentToEdit?: Appointment;
  @Output() appointmentSaved = new EventEmitter<void>();
  @Output() formClosed = new EventEmitter<void>();

  appointmentForm!: FormGroup;
  appointmentTypes = Object.values(AppointmentType);
  isVisible = false;
  isEditMode = false;
  colorOptions = [
    { name: 'Blue', value: '#2C87F2' },
    { name: 'Green', value: '#2ECC71' },
    { name: 'Red', value: '#E74C3C' },
    { name: 'Yellow', value: '#F1C40F' },
    { name: 'Purple', value: '#9B59B6' },
    { name: 'Orange', value: '#E67E22' }
  ];

  constructor(
    private fb: FormBuilder,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.appointmentForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', Validators.maxLength(500)],
      startTime: ['', Validators.required],
      endTime: ['', Validators.required],
      location: [''],
      colorCode: ['#2C87F2'],
      participants: [''],
      type: [AppointmentType.MEETING]
    });
  }

  openForm(date?: Date, appointment?: Appointment): void {
    this.isVisible = true;

    if (appointment) {
      this.isEditMode = true;
      this.populateForm(appointment);
    } else {
      this.isEditMode = false;
      this.resetForm();
      if (date) {
        const startTime = new Date(date);
        startTime.setHours(9, 0, 0); // Default to 9 AM
        const endTime = new Date(startTime);
        endTime.setHours(10, 0, 0); // Default to 10 AM

        this.appointmentForm.patchValue({
          startTime: this.formatDateTime(startTime),
          endTime: this.formatDateTime(endTime)
        });
      }
    }
  }

  populateForm(appointment: Appointment): void {
    this.appointmentForm.patchValue({
      title: appointment.title,
      description: appointment.description,
      startTime: this.formatDateTime(new Date(appointment.startTime)),
      endTime: this.formatDateTime(new Date(appointment.endTime)),
      location: appointment.location,
      colorCode: appointment.colorCode || '#2C87F2',
      participants: appointment.participants,
      type: appointment.type || AppointmentType.MEETING
    });
  }

  resetForm(): void {
    this.appointmentForm.reset({
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      location: '',
      colorCode: '#2C87F2',
      participants: '',
      type: AppointmentType.MEETING
    });
  }

  formatDateTime(date: Date): string {
    return date.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:mm
  }

  onSubmit(): void {
    if (this.appointmentForm.invalid) {
      this.markFormGroupTouched(this.appointmentForm);
      return;
    }

    const formData = this.appointmentForm.value;
    const appointment: Appointment = {
      ...formData,
      startTime: new Date(formData.startTime).toISOString(),
      endTime: new Date(formData.endTime).toISOString()
    };

    if (this.isEditMode && this.appointmentToEdit?.id) {
      appointment.id = this.appointmentToEdit.id;
      this.appointmentService.updateAppointment(appointment.id, appointment).subscribe({
        next: () => {
          this.onSuccess('Appointment updated successfully!');
        },
        error: (error) => {
          this.onError('Failed to update appointment', error);
        }
      });
    } else {
      this.appointmentService.createAppointment(appointment).subscribe({
        next: () => {
          this.onSuccess('Appointment created successfully!');
        },
        error: (error) => {
          this.onError('Failed to create appointment', error);
        }
      });
    }
  }

  onDelete(): void {
    if (this.appointmentToEdit?.id && confirm('Are you sure you want to delete this appointment?')) {
      this.appointmentService.deleteAppointment(this.appointmentToEdit.id).subscribe({
        next: () => {
          this.onSuccess('Appointment deleted successfully!');
        },
        error: (error) => {
          this.onError('Failed to delete appointment', error);
        }
      });
    }
  }

  onSuccess(message: string): void {
    alert(message);
    this.closeForm();
    this.appointmentSaved.emit();
  }

  onError(message: string, error: any): void {
    console.error(message, error);
    alert(`${message}. Please try again.`);
  }

  closeForm(): void {
    this.isVisible = false;
    this.resetForm();
    this.formClosed.emit();
  }

  markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}
