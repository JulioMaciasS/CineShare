import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink,NgIf],
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.css']  // Corrected 'styleUrl' to 'styleUrls'
})
export class NavBarComponent {

  authService = inject(AuthService);

  menuValue: boolean = false;
  menuIcon: string = "bi bi-list";

  openMenu() {
    this.menuValue = !this.menuValue;
    this.updateMenuIcon();
  }

  closeMenu() {
    this.menuValue = false;
    this.updateMenuIcon();
  }

  logout() {
    this.authService.logout();
  }

  isLogged = (): string => {
    // Return "Log out" if the user is logged in, otherwise "Login"
    return this.authService.isUserLogged() ? "Log out" : "Login";
  }

  updateMenuIcon() {
    this.menuIcon = this.menuValue ? "bi bi-x" : "bi bi-list";
  }

  ngOnInit() {
    // Any initialization logic can go here
  }
}
