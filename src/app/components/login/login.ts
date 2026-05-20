import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
const apiUrl = 'http://localhost:3000/api'; // Update with your backend URL
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(
    private router: Router,
    private http: HttpClient,
  ) {}
  loginData = {
    email: '',
    password: '',
  };
  login() {
    console.log('Login data:', this.loginData);
    this.http.post(`${apiUrl}/auth/login`, this.loginData).subscribe(
      (response: any) => {
        console.log('Login successful:', response);
        // Store the token in localStorage or a service
        localStorage.setItem('token', response.token);
        // Navigate to the dashboard or home page
        this.router.navigate(['/dashboard']);
      },
      (error) => {
        console.error('Login failed:', error);
        alert('Login failed. Please check your credentials and try again.');
      },
    );
  }
  register() {
    this.router.navigate(['/register']);
  }
}
