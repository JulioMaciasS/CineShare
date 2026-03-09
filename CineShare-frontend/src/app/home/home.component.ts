import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, NgIf],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  
  authService = inject(AuthService);
  router = inject(Router);

constructor(){}

isLogged: boolean = false;

checkLogged(){
this.isLogged = this.authService.isUserLogged()
}

ngOnInit(){
  this.checkLogged();
}

}
