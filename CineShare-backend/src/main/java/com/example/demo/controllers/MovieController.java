package com.example.demo.controllers;

import com.example.demo.domain.LikeRequestDto;
import com.example.demo.models.Movie;
import com.example.demo.repositorys.MovieRepository;
import com.example.demo.services.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin  // Enable CORS for your Angular app
@RequestMapping("/api/movies")
public class MovieController {

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private MovieService movieService;  // Follow naming conventions

    // Fetch all movies
 @GetMapping
public List<Movie> getAllMovies() {
   return movieService.getAllMoviesByRating();
}

    // Fetch movie by ID
    @GetMapping("/{id}")
    public Movie getMovieById(@PathVariable int id) {
        return movieRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Movie not found"));
    }

    // Create a new movie
    @PostMapping(value = "/create", consumes = "application/json")
    public ResponseEntity<Movie> createMovie(@RequestBody Movie passedMovie) {
        return ResponseEntity.ok(movieService.createmovie(passedMovie));
    }

    @PostMapping("/like")
    public ResponseEntity<Map<String, String>> likeMovie(@RequestBody LikeRequestDto likeRequest) {
        movieService.updateLikes(likeRequest.getMovieId(), likeRequest.getUserEmail());

        // Create a JSON object to return as a response
        Map<String, String> response = new HashMap<>();
        response.put("message", "Like action processed");

        return ResponseEntity.ok(response);
    }


    // Fetch the user's movie list
    @GetMapping("/my-list")
    public ResponseEntity<List<Movie>> getMyList(@RequestParam String email) {
        List<Movie> movies = movieService.getMyList(email);  // Fetch movie list based on email
        return ResponseEntity.ok(movies);
    }

    // Create a movie and associate it with the user's list (Changed to POST)
    @PostMapping(value = "/createOnMyList", consumes = "application/json")
    public ResponseEntity<Movie> createMyMovie(@RequestBody Movie passedMovie, @RequestParam String email) {
        return ResponseEntity.ok(movieService.createMyMovie(passedMovie, email));
    }
}
