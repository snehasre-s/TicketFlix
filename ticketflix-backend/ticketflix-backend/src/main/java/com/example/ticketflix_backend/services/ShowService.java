package com.example.ticketflix_backend.services;

import com.example.ticketflix_backend.dtos.request.ShowRequest;
import com.example.ticketflix_backend.dtos.response.ShowResponse;
import com.example.ticketflix_backend.exceptions.ResourceNotFoundException;
import com.example.ticketflix_backend.entities.Movie;
import com.example.ticketflix_backend.entities.Screen;
import com.example.ticketflix_backend.entities.Show;
import com.example.ticketflix_backend.repositories.MovieRepository;
import com.example.ticketflix_backend.repositories.ScreenRepository;
import com.example.ticketflix_backend.repositories.ShowRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ShowService {
    
    private final ShowRepository showRepository;
    private final MovieRepository movieRepository;
    private final ScreenRepository screenRepository;
    
    @Transactional(readOnly = true)
    public List<ShowResponse> getShowsByMovie(Long movieId) {
        return showRepository.findByMovieIdAndIsActiveTrue(movieId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<ShowResponse> getShowsByMovieAndDate(Long movieId, LocalDate date) {
        return showRepository.findByMovieIdAndShowDateAndIsActiveTrue(movieId, date)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<ShowResponse> getShowsByMovieCityAndDate(Long movieId, String city, LocalDate date) {
        return showRepository.findShowsByMovieCityAndDate(movieId, city, date)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<ShowResponse> getUpcomingShowsByMovie(Long movieId) {
        return showRepository.findUpcomingShowsByMovie(movieId, LocalDate.now())
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public ShowResponse getShowById(Long id) {
        Show show = showRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Show not found with id: " + id));
        return convertToResponse(show);
    }
    
    @Transactional
    public ShowResponse createShow(ShowRequest request) {
        Movie movie = movieRepository.findById(request.getMovieId())
                .orElseThrow(() -> new ResourceNotFoundException("Movie not found with id: " + request.getMovieId()));
        
        Screen screen = screenRepository.findById(request.getScreenId())
                .orElseThrow(() -> new ResourceNotFoundException("Screen not found with id: " + request.getScreenId()));
        
        // Calculate end time based on movie duration
        LocalTime endTime = request.getShowTime().plusMinutes(movie.getDuration() + 15); // 15 min buffer
        
        Show show = Show.builder()
                .movie(movie)
                .screen(screen)
                .showDate(request.getShowDate())
                .showTime(request.getShowTime())
                .endTime(endTime)
                .availableSeats(screen.getTotalSeats())
                .basePrice(request.getBasePrice())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();
        
        Show savedShow = showRepository.save(show);
        log.info("Show created successfully for movie: {} at {}", movie.getTitle(), request.getShowTime());
        return convertToResponse(savedShow);
    }
    
    @Transactional
    public ShowResponse updateShow(Long id, ShowRequest request) {
        Show show = showRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Show not found with id: " + id));
        
        Movie movie = movieRepository.findById(request.getMovieId())
                .orElseThrow(() -> new ResourceNotFoundException("Movie not found with id: " + request.getMovieId()));
        
        Screen screen = screenRepository.findById(request.getScreenId())
                .orElseThrow(() -> new ResourceNotFoundException("Screen not found with id: " + request.getScreenId()));
        
        LocalTime endTime = request.getShowTime().plusMinutes(movie.getDuration() + 15);
        
        show.setMovie(movie);
        show.setScreen(screen);
        show.setShowDate(request.getShowDate());
        show.setShowTime(request.getShowTime());
        show.setEndTime(endTime);
        show.setBasePrice(request.getBasePrice());
        if (request.getIsActive() != null) {
            show.setIsActive(request.getIsActive());
        }
        
        Show updatedShow = showRepository.save(show);
        log.info("Show updated successfully: {}", updatedShow.getId());
        return convertToResponse(updatedShow);
    }
    
    @Transactional
    public void deleteShow(Long id) {
        Show show = showRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Show not found with id: " + id));
        
        show.setIsActive(false);
        showRepository.save(show);
        log.info("Show soft deleted: {}", show.getId());
    }
    
    private ShowResponse convertToResponse(Show show) {
        return ShowResponse.builder()
                .id(show.getId())
                .movieId(show.getMovie().getId())
                .movieTitle(show.getMovie().getTitle())
                .moviePosterUrl(show.getMovie().getPosterUrl())
                .movieDuration(show.getMovie().getDuration())
                .movieGenre(show.getMovie().getGenre())
                .movieLanguage(show.getMovie().getLanguage())
                .screenId(show.getScreen().getId())
                .screenName(show.getScreen().getName())
                .screenType(show.getScreen().getScreenType())
                .totalSeats(show.getScreen().getTotalSeats())
                .theaterId(show.getScreen().getTheater().getId())
                .theaterName(show.getScreen().getTheater().getName())
                .theaterLocation(show.getScreen().getTheater().getLocation())
                .theaterCity(show.getScreen().getTheater().getCity())
                .showDate(show.getShowDate())
                .showTime(show.getShowTime())
                .endTime(show.getEndTime())
                .formattedShowTime(show.getFormattedShowTime())
                .availableSeats(show.getAvailableSeats())
                .basePrice(show.getBasePrice())
                .isActive(show.getIsActive())
                .isBookable(show.isBookable())
                .createdAt(show.getCreatedAt())
                .updatedAt(show.getUpdatedAt())
                .build();
    }
}