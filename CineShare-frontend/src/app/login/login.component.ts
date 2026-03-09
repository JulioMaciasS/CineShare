import { NgClass, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { User } from '../models/user';
import { CookieService } from 'ngx-cookie-service';
import { appConfig } from '../config/app-config';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NgIf,FormsModule, ReactiveFormsModule, NgClass, RouterLink, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {

  private apiUrl = `${appConfig.apiBaseUrl}/users`;
  loginForm: FormGroup;
  http = inject(HttpClient);
  authService = inject(AuthService);
  router = inject(Router)
  cookieService = inject(CookieService);

  constructor(private formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  checkLogged(){
    this.authService.isUserLogged() ? this.router.navigateByUrl('') : null;
}

onSubmit(): void {
  // Convert the email to lowercase before sending the login request
  const loginPayload = {
    email: this.loginForm.get('email')?.value.toLowerCase(), // Convert email to lowercase
    password: this.loginForm.get('password')?.value
  };

  this.http
    .post<{ status: string; message: string; username: string; token: string; email: string; userId: string }>(
      this.apiUrl + '/login',
      loginPayload
    )
    .subscribe((response) => {
      // Create a new User object
      const user: User = {
        email: response.email,
        token: response.token,
        username: response.username,
        userId: parseInt(response.userId)
      };
          // Store the token in cookies
          this.cookieService.set('token', user.token);
          this.cookieService.set('userEmail', user.email);
          this.cookieService.set('userId', user.userId.toString());
      // Use the auth service to set the current user
      this.authService.currentUserSig.set(user);
      
      // Navigate to the home page
      this.router.navigateByUrl('/');
    });
}


  ngOnInit(){
this.checkLogged();
  }
}
