import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private router: Router) {}

  loginUser() {

    let data: any = localStorage.getItem('user');

    let user = JSON.parse(data);

    if (
      this.email == user.email &&
      this.password == user.password
    ) {

      alert("Login Success");

      this.router.navigate(['/profile']);

    } else {

      alert("Invalid User");

    }
  }
}