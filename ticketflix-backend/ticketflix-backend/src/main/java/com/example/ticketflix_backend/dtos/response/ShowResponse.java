package com.example.ticketflix_backend.dtos.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
@Builder
public class ShowResponse {
    private Long id;
    private Long movieId;
    private String movieTitle;
    private String moviePosterUrl;
    private Integer movieDuration;
    private String movieGenre;
    private String movieLanguage;
    private Long screenId;
    private String screenName;
    private String screenType;
    private Integer totalSeats;
    private Long theaterId;
    private String theaterName;
    private String theaterLocation;
    private String theaterCity;
    private LocalDate showDate;
    private LocalTime showTime;
    private LocalTime endTime;
    private String formattedShowTime;
    private Integer availableSeats;
    private BigDecimal basePrice;
    private Boolean isActive;
    private boolean isBookable;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}