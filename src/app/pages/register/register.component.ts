import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../auth.service';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MaterialModule
  ],
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  registerData = {
    username: '',
    email: '',
    password: ''
  };

  message = '';

  constructor(private authService: AuthService) { }

  onRegister() {

    this.authService.register(this.registerData).subscribe({
      next: () => {
        this.message = 'User Registered Successfully';
      },
      error: (err) => {
        this.message = err.error;
      }
    });
  }
}