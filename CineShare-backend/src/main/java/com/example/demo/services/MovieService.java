package com.example.demo.services;

import com.example.demo.models.Movie;
import com.example.demo.models.User;
import com.example.demo.repositorys.MovieRepository;
import com.example.demo.repositorys.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MovieService {
    
    @Autowired
    MovieRepository movieRepository;

    @Autowired
    UserRepository userRepository;


    public Movie createmovie(Movie newMovie) {
        Movie movie = new Movie();
        movie.setUserId(newMovie.getUserId());
        movie.setUrl(newMovie.getUrl());
        movie.setTitle(newMovie.getTitle());
        movie.setDescription(newMovie.getDescription());
        movie.setRating(newMovie.getRating());
        return movieRepository.save(movie);
    }

    public Movie createMyMovie(Movie newMovie, String email) {
    // Save the new movie to the movie repository
    Movie savedMovie = movieRepository.save(newMovie);

    // Fetch the user by email
    Optional<User> userOpt = userRepository.findByEmail(email);

    if (userOpt.isPresent()) {
        User user = userOpt.get();

        // Add the saved movie's ID to the user's movie list
        List<Integer> userMovies = user.getMoviesId();
        userMovies.add(savedMovie.getId());
        user.setMoviesId(userMovies);

        // Save the updated user back to the user repository
        userRepository.save(user);
    } else {
        throw new RuntimeException("User not found");
    }

    return savedMovie;
}

    public void updateLikes(Integer movieId, String userEmail) {
    // Fetch user and movie by userEmail and movieId
    Optional<User> userOpt = userRepository.findByEmail(userEmail);
    Optional<Movie> movieOpt = movieRepository.findById(movieId);

    // Check if both the user and the movie exist
    if (userOpt.isPresent() && movieOpt.isPresent()) {
        User user = userOpt.get();
        Movie movie = movieOpt.get();

        // Get the user's liked movie IDs
        List<Integer> userLikes = user.getLikesId();
        boolean isLiked = false;

        // Check if the user has already liked the movie
        for (int userLike : userLikes) {
            if (userLike == movieId) {
                isLiked = true;
                break;
            }
        }

        // If the user already liked the movie, unlike it
        if (isLiked) {
            movie.setLikes(movie.getLikes() - 1);
            user.setLikesId(removeMovieFromLikes(userLikes, movieId)); // Remove movie from user's likes list
        }
        // If the user hasn't liked the movie yet, like it
        else {
            movie.setLikes(movie.getLikes() + 1);
            user.setLikesId(addMovieToLikes(userLikes, movieId)); // Add movie to user's likes list
        }

        // Save the updated movie and user entities
        movieRepository.save(movie);
        userRepository.save(user);
    } else {
        throw new RuntimeException("User or Movie not found");
    }
}

// Helper function to remove movie from the user's likes list
private List<Integer> removeMovieFromLikes(List<Integer> userLikes, Integer movieId) {
    userLikes.remove(movieId);
    return userLikes;
}

// Helper function to add movie to the user's likes list
private List<Integer> addMovieToLikes(List<Integer> userLikes, Integer movieId) {
    userLikes.add(movieId);
    return userLikes;
}

  public List<Movie> getMyList(String email) {
    // Fetch the user by email
    Optional<User> userOpt = userRepository.findByEmail(email);

    // Check if the user exists
    if (userOpt.isPresent()) {
        User user = userOpt.get();

        // Get the user's added movie IDs
        List<Integer> movieIds = user.getMoviesId();

        // Fetch the movies by their IDs

        return movieRepository.findAllById(movieIds);
    } else {
        throw new RuntimeException("User not found");
    }
}

public List<Movie> getAllMoviesByRating() {
    List<Movie> movies = movieRepository.findAll();
    movies.sort((m1, m2) -> Integer.compare(m2.getLikes(), m1.getLikes())); // Sort by likes in descending order
return movies;
    }


}
