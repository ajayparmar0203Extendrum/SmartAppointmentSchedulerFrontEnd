import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MaterialModule } from '../../material.module';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MaterialModule
  ],
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.css']
})
export class AppointmentsComponent {

  selectedDate: any;

  timeSlots: any[] = [];

  message = '';

  constructor(private appointmentService: AppointmentService) { }

  getSlots() {

    const date = new Date(this.selectedDate)
      .toISOString()
      .split('T')[0];

    this.appointmentService.getAvailableSlots(date)
      .subscribe({
        next: (res: any) => {

          this.timeSlots = res;
        },
        error: () => {

          this.message = 'No Time Slots Available';
        }
      });
  }

  bookSlot(id: number) {

    this.appointmentService.bookAppointment(id)
      .subscribe({
        next: () => {

          this.message = 'Appointment Booked Successfully';
        },
        error: () => {

          this.message = 'Booking Failed';
        }
      });
  }
}