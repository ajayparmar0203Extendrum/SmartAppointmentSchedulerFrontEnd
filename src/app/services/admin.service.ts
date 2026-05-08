import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  apiUrl = 'https://localhost:44348/api/Admin';

  constructor(private http: HttpClient) { }

  getHeaders() {

    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  createSlot(data: any) {

    return this.http.post(
      `${this.apiUrl}/CreateSlot`,
      data,
      this.getHeaders()
    );
  }

  getPendingAppointments() {

    return this.http.get(
      `${this.apiUrl}/GetAppointment`,
      this.getHeaders()
    );
  }

  updateAppointment(timeSlotId: number, value: number) {

    return this.http.post(
      `${this.apiUrl}/UpdatePending?timeSlotId=${timeSlotId}&value=${value}`,
      {},
      this.getHeaders()
    );
  }

  markCompleted() {

    return this.http.post(
      `${this.apiUrl}/MarkCompleted`,
      {},
      this.getHeaders()
    );
  }
}