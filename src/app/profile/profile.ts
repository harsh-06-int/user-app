import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent {

  user: any;

  constructor() {

    let data: any = localStorage.getItem('user');

    this.user = JSON.parse(data);
  }
}