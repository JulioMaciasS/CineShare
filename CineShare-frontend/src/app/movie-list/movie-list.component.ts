import { Component, inject } from '@angular/core';
import { Movie } from '../models/movie';
import { NgFor, NgIf } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { MoviesService } from '../services/movies.service';
import { AuthService } from '../services/auth.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-movie-list',
  imports: [NgFor, NgIf, FormsModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.css'], // Fix: 'styleUrl' to 'styleUrls'
})
export class MovieListComponent {
  movies: Movie[] = [];
  authService = inject(AuthService);
  cookieService = inject(CookieService);

  newMovieForm: boolean = false;
  movieForm: FormGroup = new FormGroup({});

  descriptionLength: number = 0;
  almostMaxDescription: boolean = false;

  // Model to bind form inputs
  newMovie: Movie = {
    id: 0,
    userId: this.cookieService.get('userId')
      ? parseInt(this.cookieService.get('userId') || '')
      : 0,
    url: '',
    title: '',
    rating: 0,
    description: '',
    likes: 0,
  };

  constructor(
    private formBuilder: FormBuilder,
    private moviesService: MoviesService
  ) {
    this.movieForm = this.formBuilder.group({
      url: ['', [Validators.required, Validators.pattern('(https?://.*)')]], // URL validation with regex
      title: ['', Validators.required],
      rating: [
        null,
        [Validators.required, Validators.min(1), Validators.max(10)],
      ],
      description: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(150),
        ],
      ],
    });

    this.movieForm.get('description')?.valueChanges.subscribe((value) => {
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
      this.moviesService
        .addMyMovie('/movies/createOnMyList', this.movieForm.value as Movie)
        .subscribe({
          next: () => {
            this.fetchMovies();
            this.movieForm.reset();
          },
          error: () => {},
        });

      this.newMovieForm = false;
    }
  }

  createNewMovie() {
    this.newMovieForm = true;
  }

  closeMovieForm() {
    this.newMovieForm = false;
  }

  fetchMovies() {
    this.moviesService.getMyMovies('/movies/my-list').subscribe({
      next: (data: Movie[]) => {
        this.movies = data;
      },
      error: () => {},
    });
  }

  ngOnInit() {
    if (this.authService.checkLogged()) {
      this.fetchMovies();
    }
  }
}
