import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  constructor(
    private router: Router,
    private http: HttpClient,
  ) {}
  email: string = '';
  password: string = '';
  name: string = '';
  register() {
    const registerData = {
      name: this.name,
      email: this.email,
      password: this.password,
    };
    console.log('Register data:', registerData);
    this.http.post('http://localhost:3000/api/auth/register', registerData).subscribe(
      (response) => {
        console.log('Registration successful:', response);
        alert('Registration successful! Please log in.');
        this.router.navigate(['/login']);
      },
      (error) => {
        console.error('Registration failed:', error);
        alert('Registration failed. Please try again.');
      },
    );
  }
}
