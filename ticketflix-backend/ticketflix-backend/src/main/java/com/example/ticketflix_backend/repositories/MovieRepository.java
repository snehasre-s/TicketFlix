package com.example.ticketflix_backend.repositories;

import com.example.ticketflix_backend.entities.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Long> {
    
    List<Movie> findByIsActiveTrue();
    
    List<Movie> findByIsActiveTrueOrderByReleaseDateDesc();
    
    List<Movie> findByGenreAndIsActiveTrue(String genre);
    
    List<Movie> findByLanguageAndIsActiveTrue(String language);
    
    @Query("SELECT DISTINCT m.genre FROM Movie m WHERE m.genre IS NOT NULL AND m.isActive = true ORDER BY m.genre")
    List<String> findDistinctGenres();
    
    @Query("SELECT DISTINCT m.language FROM Movie m WHERE m.language IS NOT NULL AND m.isActive = true ORDER BY m.language")
    List<String> findDistinctLanguages();
    
    @Query("SELECT m FROM Movie m WHERE m.isActive = true " +
           "AND (:title IS NULL OR LOWER(m.title) LIKE LOWER(CONCAT('%', :title, '%'))) " +
           "AND (:genre IS NULL OR m.genre = :genre) " +
           "AND (:language IS NULL OR m.language = :language)")
    List<Movie> searchMovies(@Param("title") String title,
                            @Param("genre") String genre,
                            @Param("language") String language);
    
    @Query("SELECT m FROM Movie m WHERE m.isActive = true AND m.releaseDate >= :date ORDER BY m.releaseDate ASC")
    List<Movie> findUpcomingMovies(@Param("date") LocalDate date);
    
    @Query("SELECT m FROM Movie m WHERE m.isActive = true AND m.releaseDate < :date ORDER BY m.releaseDate DESC")
    List<Movie> findReleasedMovies(@Param("date") LocalDate date);
}