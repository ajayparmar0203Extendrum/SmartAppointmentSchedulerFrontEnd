import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MaterialModule } from '../../material.module';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-my-appointments',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule
  ],
  templateUrl: './my-appointments.component.html',
  styleUrls: ['./my-appointments.component.css']
})
export class MyAppointmentsComponent implements OnInit {

  appointments: any[] = [];

  displayedColumns: string[] = [
    'id',
    'timeSlotId',
    'status',
    'createdAt',
    'action'
  ];

  constructor(private appointmentService: AppointmentService) { }

  ngOnInit(): void {

    this.loadAppointments();
  }

  loadAppointments() {

    this.appointmentService.getAppointments()
      .subscribe({
        next: (res: any) => {

          this.appointments = res;
        }
      });
  }

  cancelAppointment(id: number) {

    this.appointmentService.cancelAppointment(id)
      .subscribe({
        next: () => {

          this.loadAppointments();
        }
      });
  }
}