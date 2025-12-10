package com.example.ticketflix_backend.dtos.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class MovieRequest {
    @NotBlank
    private String title;
    private String description;
    @NotNull
    private Integer duration;
    private String genre;
    private String language;
    private LocalDate releaseDate;
    private BigDecimal rating;
    private String posterUrl;
    private String trailerUrl;
    private Boolean isActive;
}