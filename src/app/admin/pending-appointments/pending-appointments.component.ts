import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MaterialModule } from '../../material.module';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-pending-appointments',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule
  ],
  templateUrl: './pending-appointments.component.html',
  styleUrls: ['./pending-appointments.component.css']
})
export class PendingAppointmentsComponent implements OnInit {

  appointments: any[] = [];

  displayedColumns = [
    'id',
    'userId',
    'timeSlotId',
    'status',
    'actions'
  ];

  constructor(private adminService: AdminService) { }

  ngOnInit(): void {

    this.loadAppointments();
  }

  loadAppointments() {

    this.adminService.getPendingAppointments()
      .subscribe({
        next: (res: any) => {

          this.appointments = res;
        }
      });
  }

  approveAppointment(timeSlotId: number) {

    this.adminService.updateAppointment(timeSlotId, 1)
      .subscribe({
        next: () => {

          this.loadAppointments();
        }
      });
  }

  rejectAppointment(timeSlotId: number) {

    this.adminService.updateAppointment(timeSlotId, 2)
      .subscribe({
        next: () => {

          this.loadAppointments();
        }
      });
  }
}