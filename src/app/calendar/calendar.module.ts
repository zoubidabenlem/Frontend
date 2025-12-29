import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; // Add ReactiveFormsModule

import { CalendarRoutingModule } from './calendar-routing.module';
import { CalendarContainerComponent } from './calendar-container/calendar-container.component';
import { MonthViewComponent } from './month-view/month-view.component';
import { DayCellComponent } from './day-cell/day-cell.component';
import { AppointmentFormComponent } from './appointment-form/appointment-form.component';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';

@NgModule({
  declarations: [
    CalendarContainerComponent,
    MonthViewComponent,
    DayCellComponent,
    AppointmentFormComponent,
    AppointmentListComponent
  ],
  imports: [
    CommonModule,
    CalendarRoutingModule,
    FormsModule,
    ReactiveFormsModule // Add this line
  ]
})
export class CalendarModule { }
