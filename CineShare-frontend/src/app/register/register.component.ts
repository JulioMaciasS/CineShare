import { NgClass, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { User } from '../models/user';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { appConfig } from '../config/app-config';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [NgIf, FormsModule, ReactiveFormsModule, NgClass],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']  // Corrected from 'styleUrl' to 'styleUrls'
})
export class RegisterComponent {

  private apiUrl = `${appConfig.apiBaseUrl}/users`;

  registerForm: FormGroup;
  http = inject(HttpClient);
  authService = inject(AuthService);
  router = inject(Router)
  cookieService = inject(CookieService);

  constructor(private formBuilder: FormBuilder) {
    this.registerForm = this.formBuilder.group({
      userName: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validator: this.passwordMatchValidator });
  }

  checkLogged(){
this.authService.isUserLogged() ? this.router.navigateByUrl('') : null;
  }
  
  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value ? null : { 'mismatch': true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      // Create the payload in the correct format
      const payload = {
        username: this.registerForm.get('userName')?.value,
        email: this.registerForm.get('email')?.value.toLowerCase(),
        password: this.registerForm.get('password')?.value
      };
      
      // Your existing code
      this.http.post<{ status: string; message: string; username: string; token: string; email: string; userId: number }>(
        this.apiUrl + '/register', 
        payload
      )
      .subscribe(
        (response) => {
          const user: User = {
            email: response.email,
            token: response.token,
            username: response.username,
            userId: response.userId
          };
      
          // Store the token in cookies
          this.cookieService.set('token', user.token);
          this.cookieService.set('userEmail', user.email);
          this.cookieService.set('userId', user.userId.toString());
      
          // Use the auth service to set the current user
          this.authService.currentUserSig.set(user);
          
          // Navigate to the home page
          this.router.navigateByUrl('/');
        },
        (error) => {
          console.error('There was an error during the registration:', error);
        }
      );
    }
}

  
  ngOnInit(){
    this.checkLogged();
  }

}
