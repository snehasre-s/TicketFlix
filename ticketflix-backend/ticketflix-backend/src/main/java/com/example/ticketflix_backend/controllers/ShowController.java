package com.example.ticketflix_backend.controllers;

import com.example.ticketflix_backend.dtos.request.ShowRequest;
import com.example.ticketflix_backend.dtos.response.MessageResponse;
import com.example.ticketflix_backend.dtos.response.ShowResponse;
import com.example.ticketflix_backend.services.ShowService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/shows")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200", maxAge = 3600)
public class ShowController {
    
    private final ShowService showService;
    

    @GetMapping("/{id}")
    public ResponseEntity<ShowResponse> getShowById(@PathVariable Long id) {
        ShowResponse show = showService.getShowById(id);
        return ResponseEntity.ok(show);
    }
    
    @GetMapping("/movie/{movieId}")
    public ResponseEntity<List<ShowResponse>> getShowsByMovie(@PathVariable Long movieId) {
        List<ShowResponse> shows = showService.getShowsByMovie(movieId);
        return ResponseEntity.ok(shows);
    }
    
    @GetMapping("/movie/{movieId}/date/{date}")
    public ResponseEntity<List<ShowResponse>> getShowsByMovieAndDate(
            @PathVariable Long movieId,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<ShowResponse> shows = showService.getShowsByMovieAndDate(movieId, date);
        return ResponseEntity.ok(shows);
    }
    
    @GetMapping("/movie/{movieId}/city/{city}/date/{date}")
    public ResponseEntity<List<ShowResponse>> getShowsByMovieCityAndDate(
            @PathVariable Long movieId,
            @PathVariable String city,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<ShowResponse> shows = showService.getShowsByMovieCityAndDate(movieId, city, date);
        return ResponseEntity.ok(shows);
    }
    
    @GetMapping("/movie/{movieId}/upcoming")
    public ResponseEntity<List<ShowResponse>> getUpcomingShowsByMovie(@PathVariable Long movieId) {
        List<ShowResponse> shows = showService.getUpcomingShowsByMovie(movieId);
        return ResponseEntity.ok(shows);
    }
    

    @PostMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ShowResponse> createShow(@Valid @RequestBody ShowRequest request) {
        ShowResponse show = showService.createShow(request);
        return new ResponseEntity<>(show, HttpStatus.CREATED);
    }
    
    @PutMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ShowResponse> updateShow(
            @PathVariable Long id,
            @Valid @RequestBody ShowRequest request) {
        ShowResponse show = showService.updateShow(id, request);
        return ResponseEntity.ok(show);
    }
    
    @DeleteMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageResponse> deleteShow(@PathVariable Long id) {
        showService.deleteShow(id);
        return ResponseEntity.ok(MessageResponse.success("Show deleted successfully"));
    }
}