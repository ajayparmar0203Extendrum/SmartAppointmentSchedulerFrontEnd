import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { MaterialModule } from '../../material.module';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MaterialModule,RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  logout() {

    this.authService.logout();

    this.router.navigate(['/login']);
  }
}