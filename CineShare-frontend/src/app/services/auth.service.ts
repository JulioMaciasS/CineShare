import { inject, Injectable, signal } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  // Signal to track the current user
  currentUserSig = signal<User | undefined | null>(undefined);
  router = inject(Router);

  // Logout method to reset the user signal and navigate to login
  logout() {
    this.currentUserSig.set(null);
    this.router.navigateByUrl('/login');
  }

  // Method to check if the user is logged in, and redirect to login if not
    checkLogged(): boolean {
    const currentUser = this.currentUserSig();

    // Redirect to login if the user is undefined or null
    if (currentUser === undefined || currentUser === null) {
      this.router.navigateByUrl('/login');
      return false;
    }
    return true;
  }

  // Method to return true if a user is logged in (i.e., signal is not null)
  isUserLogged = (): boolean => {
    const currentUser = this.currentUserSig();
    return currentUser !== null && currentUser !== undefined;
  }
}
