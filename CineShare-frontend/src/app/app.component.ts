import { Component, OnDestroy, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { provideHttpClient, withFetch } from '@angular/common/http'; // Ensure correct import paths
import { AuthService } from './services/auth.service'; // Adjust the import path as needed
import { RouterOutlet, RouterModule } from '@angular/router';
import { MovieListComponent } from './movie-list/movie-list.component'; // Adjust the import path as needed
import { HomeComponent } from './home/home.component'; // Adjust the import path as needed
import { NavBarComponent } from './nav-bar/nav-bar.component'; // Adjust the import path as needed
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterModule,
    MovieListComponent,
    HomeComponent,
    NavBarComponent,
    FooterComponent
  ],
  providers: [
    { provide: 'HTTP_CLIENT', useFactory: () => provideHttpClient(withFetch()) } // Adjusted provider
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'] // Corrected styleUrls property
})
export class AppComponent implements OnDestroy {

  authService = inject(AuthService);
  private destroy$ = new Subject<void>();  // Added to handle cleanup

  constructor(private router: Router) { }

  ngOnInit() {
    this.router.events
      .pipe(takeUntil(this.destroy$)) // Unsubscribe when component is destroyed
      .subscribe((evt) => {
        if (typeof window !== 'undefined' && evt instanceof NavigationEnd) {
          window.scrollTo(0, 0);
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next(); // Trigger unsubscription
    this.destroy$.complete(); // Complete the subject to clean up
  }
}