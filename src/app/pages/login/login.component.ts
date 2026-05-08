import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../auth.service';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MaterialModule
  ],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  loginData = {
    email: '',
    password: ''
  };

  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  onLogin() {

    this.authService.login(this.loginData).subscribe({
      next: (res) => {

        this.authService.saveToken(res.access);

        this.router.navigate(['/dashboard']);
      },
      error: () => {

        this.errorMessage = 'Invalid Email or Password';
      }
    });
  }
}