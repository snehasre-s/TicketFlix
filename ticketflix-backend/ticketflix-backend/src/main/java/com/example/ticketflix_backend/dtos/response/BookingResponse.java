package com.example.ticketflix_backend.dtos.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingResponse {

    private Long id;
    private String bookingNumber;


    private Long userId;
    private String userName;
    private String userEmail;


    private Long showId;
    private LocalDate showDate;
    private LocalTime showTime;


    private Long movieId;
    private String movieTitle;
    private String moviePosterUrl;
    private Integer movieDuration;
    private String movieGenre;
    private String movieLanguage;


    private Long theaterId;
    private String theaterName;
    private String theaterLocation;
    private String theaterCity;


    private Long screenId;
    private String screenName;
    private String screenType;


    private Integer totalSeats;
    private BigDecimal totalAmount;
    private String bookingStatus;
    private String paymentStatus;
    private LocalDateTime bookingDate;


    private List<SeatInfo> seats;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SeatInfo {
        private Long seatId;
        private String seatLabel;
        private String seatType;
        private BigDecimal price;
    }
}
