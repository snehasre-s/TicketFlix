package com.example.ticketflix_backend.controllers;

import com.example.ticketflix_backend.dtos.request.TheaterRequest;
import com.example.ticketflix_backend.dtos.response.MessageResponse;
import com.example.ticketflix_backend.dtos.response.TheaterResponse;
import com.example.ticketflix_backend.services.TheaterService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/theaters")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200", maxAge = 3600)
public class TheaterController {
    
    private final TheaterService theaterService;
    

    @GetMapping
    public ResponseEntity<List<TheaterResponse>> getAllTheaters() {
        List<TheaterResponse> theaters = theaterService.getAllTheaters();
        return ResponseEntity.ok(theaters);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<TheaterResponse> getTheaterById(@PathVariable Long id) {
        TheaterResponse theater = theaterService.getTheaterById(id);
        return ResponseEntity.ok(theater);
    }
    
    @GetMapping("/city/{city}")
    public ResponseEntity<List<TheaterResponse>> getTheatersByCity(@PathVariable String city) {
        List<TheaterResponse> theaters = theaterService.getTheatersByCity(city);
        return ResponseEntity.ok(theaters);
    }
    
    @GetMapping("/cities")
    public ResponseEntity<List<String>> getAllCities() {
        List<String> cities = theaterService.getAllCities();
        return ResponseEntity.ok(cities);
    }
    

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<TheaterResponse>> getAllTheatersForAdmin() {
        List<TheaterResponse> theaters = theaterService.getAllTheatersForAdmin();
        return ResponseEntity.ok(theaters);
    }
    
    @PostMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TheaterResponse> createTheater(@Valid @RequestBody TheaterRequest request) {
        TheaterResponse theater = theaterService.createTheater(request);
        return new ResponseEntity<>(theater, HttpStatus.CREATED);
    }
    
    @PutMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TheaterResponse> updateTheater(
            @PathVariable Long id,
            @Valid @RequestBody TheaterRequest request) {
        TheaterResponse theater = theaterService.updateTheater(id, request);
        return ResponseEntity.ok(theater);
    }
    
    @DeleteMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MessageResponse> deleteTheater(@PathVariable Long id) {
        theaterService.deleteTheater(id);
        return ResponseEntity.ok(MessageResponse.success("Theater deleted successfully"));
    }
}