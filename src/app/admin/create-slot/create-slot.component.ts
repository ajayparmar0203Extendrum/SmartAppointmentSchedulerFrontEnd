import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { MaterialModule } from '../../material.module';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-create-slot',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MaterialModule
  ],
  templateUrl: './create-slot.component.html',
  styleUrls: ['./create-slot.component.css']
})
export class CreateSlotComponent {

  slotData = {
    date: '',
    startTime: '',
    endTime: ''
  };

  message = '';

  constructor(private adminService: AdminService) { }

  createSlot() {

    this.adminService.createSlot(this.slotData)
      .subscribe({
        next: () => {

          this.message = 'Time Slot Created Successfully';
        },
        error: () => {

          this.message = 'Failed to Create Slot';
        }
      });
  }
}