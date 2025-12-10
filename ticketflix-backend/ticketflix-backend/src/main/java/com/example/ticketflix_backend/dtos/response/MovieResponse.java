package com.example.ticketflix_backend.dtos.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class MovieResponse {
    private Long id;
    private String title;
    private String description;
    private Integer duration;
    private String formattedDuration;
    private String genre;
    private String language;
    private LocalDate releaseDate;
    private BigDecimal rating;
    private String posterUrl;
    private String trailerUrl;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}