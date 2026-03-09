import { Component, inject } from '@angular/core';
import { Movie } from '../models/movie';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { MoviesService } from '../services/movies.service';
import { AuthService } from '../services/auth.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-movies-ranking',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, ReactiveFormsModule, CommonModule],
    templateUrl: './movies-ranking.component.html',
  styleUrl: './movies-ranking.component.css'
})
export class MoviesRankingComponent {

  authService = inject(AuthService);
  cookieService = inject(CookieService);

  movies: Movie[] = [];
  newMovieForm: boolean = false;
  movieForm: FormGroup = new FormGroup({});

  descriptionLength: number = 0;
  almostMaxDescription: boolean = false;

  // Model to bind form inputs
  newMovie: Movie = {
    id: 0,
    userId: this.cookieService.get("userId") ? parseInt(this.cookieService.get("userId")) : 0,
    url: '',
    title: '',
    rating: 0,
    description: '',
    likes: 0,
  };

  constructor(private formBuilder: FormBuilder, private moviesService: MoviesService) {
    this.movieForm = this.formBuilder.group({
      url: ['', [Validators.required, Validators.pattern('(https?://.*)')]], // URL validation with regex
      title: ['', Validators.required],
      rating: [null, [Validators.required, Validators.min(1), Validators.max(10)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(150)]],
    });

    this.movieForm.get('description')?.valueChanges.subscribe(value => {
      if (value) {
        this.descriptionLength = value.length;
        this.almostMaxDescription = this.descriptionLength >= 130;
      } else {
        this.descriptionLength = 0;
        this.almostMaxDescription = false;
      }
    });
  }

  addNewMovie() {
    if (this.movieForm.valid) {
      this.moviesService.addMovie("/movies/create",this.movieForm.value as Movie).subscribe({
        next: () => {
          this.fetchMovies();
          this.movieForm.reset();
        },
        error: () => {},
      });
  
      this.newMovieForm = false;
    }}

createNewMovie() {
this.newMovieForm = true;
}

closeMovieForm() {
  this.newMovieForm = false;
}


fetchMovies() {
  this.moviesService
    .getMovies('/movies')
    .subscribe({
      next: (data: Movie[]) => {
        this.movies = data;
      },
      error: () => {},
    });
}

likeMovie(movie: Movie) {
  // Call the backend to persist the like/unlike action
  const userEmail = this.cookieService.get("userEmail") || ""; // Assign an empty string if userEmail is null
  this.moviesService.addLike('/movies/like', { movieId: movie.id, userEmail })
    .subscribe({
      next: () => {
        this.fetchMovies();
      },
      error: () => {}
    });
}


ngOnInit() {
  if (this.authService.checkLogged()) {
    this.fetchMovies();
  }
}
}
