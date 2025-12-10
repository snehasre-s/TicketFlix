package com.example.ticketflix_backend.repositories;

import com.example.ticketflix_backend.entities.Show;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ShowRepository extends JpaRepository<Show, Long> {
    
    List<Show> findByMovieIdAndIsActiveTrue(Long movieId);
    
    List<Show> findByMovieIdAndShowDateAndIsActiveTrue(Long movieId, LocalDate showDate);
    
    @Query("SELECT s FROM Show s WHERE s.movie.id = :movieId " +
           "AND s.screen.theater.city = :city " +
           "AND s.showDate = :showDate " +
           "AND s.isActive = true " +
           "ORDER BY s.screen.theater.name, s.showTime")
    List<Show> findShowsByMovieCityAndDate(@Param("movieId") Long movieId,
                                           @Param("city") String city,
                                           @Param("showDate") LocalDate showDate);
    
    @Query("SELECT s FROM Show s WHERE s.movie.id = :movieId " +
           "AND s.showDate >= :startDate " +
           "AND s.isActive = true " +
           "ORDER BY s.showDate, s.showTime")
    List<Show> findUpcomingShowsByMovie(@Param("movieId") Long movieId,
                                        @Param("startDate") LocalDate startDate);
    
    List<Show> findByScreenIdAndShowDateAndIsActiveTrue(Long screenId, LocalDate showDate);
}