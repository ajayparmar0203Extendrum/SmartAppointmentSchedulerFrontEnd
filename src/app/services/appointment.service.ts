import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  apiUrl = 'https://localhost:44348/api/Appointments';

  constructor(private http: HttpClient) { }

  getHeaders() {

    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  getAvailableSlots(date: string) {

    return this.http.post(
      `${this.apiUrl}/GetTimeSlot?dateString=${date}`,
      {},
      this.getHeaders()
    );
  }

  bookAppointment(timeSlotID: number) {

    return this.http.post(
      `${this.apiUrl}/book?timeSlotID=${timeSlotID}`,
      {},
      this.getHeaders()
    );
  }

  getAppointments() {

    return this.http.get(
      `${this.apiUrl}/GetAppointments`,
      this.getHeaders()
    );
  }

  cancelAppointment(id: number) {

    return this.http.post(
      `${this.apiUrl}/CancelleAppointment?id=${id}`,
      {},
      this.getHeaders()
    );
  }
}