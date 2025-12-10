package com.example.ticketflix_backend.services;

import com.example.ticketflix_backend.dtos.request.TheaterRequest;
import com.example.ticketflix_backend.dtos.response.TheaterResponse;
import com.example.ticketflix_backend.exceptions.ResourceNotFoundException;
import com.example.ticketflix_backend.entities.Theater;
import com.example.ticketflix_backend.repositories.TheaterRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class TheaterService {
    
    private final TheaterRepository theaterRepository;
    
    @Transactional(readOnly = true)
    public List<TheaterResponse> getAllTheaters() {
        return theaterRepository.findByIsActiveTrue()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<TheaterResponse> getAllTheatersForAdmin() {
        return theaterRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public TheaterResponse getTheaterById(Long id) {
        Theater theater = theaterRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Theater not found with id: " + id));
        return convertToResponse(theater);
    }
    
    @Transactional(readOnly = true)
    public List<TheaterResponse> getTheatersByCity(String city) {
        return theaterRepository.findByCityAndIsActiveTrue(city)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public List<String> getAllCities() {
        return theaterRepository.findDistinctCities();
    }
    
    @Transactional
    public TheaterResponse createTheater(TheaterRequest request) {
        Theater theater = Theater.builder()
                .name(request.getName())
                .location(request.getLocation())
                .city(request.getCity())
                .state(request.getState())
                .pincode(request.getPincode())
                .totalScreens(request.getTotalScreens())
                .facilities(request.getFacilities())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();
        
        Theater savedTheater = theaterRepository.save(theater);
        log.info("Theater created successfully: {}", savedTheater.getName());
        return convertToResponse(savedTheater);
    }
    
    @Transactional
    public TheaterResponse updateTheater(Long id, TheaterRequest request) {
        Theater theater = theaterRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Theater not found with id: " + id));
        
        theater.setName(request.getName());
        theater.setLocation(request.getLocation());
        theater.setCity(request.getCity());
        theater.setState(request.getState());
        theater.setPincode(request.getPincode());
        theater.setTotalScreens(request.getTotalScreens());
        theater.setFacilities(request.getFacilities());
        if (request.getIsActive() != null) {
            theater.setIsActive(request.getIsActive());
        }
        
        Theater updatedTheater = theaterRepository.save(theater);
        log.info("Theater updated successfully: {}", updatedTheater.getName());
        return convertToResponse(updatedTheater);
    }
    
    @Transactional
    public void deleteTheater(Long id) {
        Theater theater = theaterRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Theater not found with id: " + id));
        
        theater.setIsActive(false);
        theaterRepository.save(theater);
        log.info("Theater soft deleted: {}", theater.getName());
    }
    
    private TheaterResponse convertToResponse(Theater theater) {
        return TheaterResponse.builder()
                .id(theater.getId())
                .name(theater.getName())
                .location(theater.getLocation())
                .city(theater.getCity())
                .state(theater.getState())
                .pincode(theater.getPincode())
                .totalScreens(theater.getTotalScreens())
                .facilities(theater.getFacilities())
                .isActive(theater.getIsActive())
                .createdAt(theater.getCreatedAt())
                .updatedAt(theater.getUpdatedAt())
                .build();
    }
}