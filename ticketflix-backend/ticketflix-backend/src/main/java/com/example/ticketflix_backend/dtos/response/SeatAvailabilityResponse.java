package com.example.ticketflix_backend.dtos.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SeatAvailabilityResponse {

    private Long screenId;
    private String screenName;
    private Integer totalSeats;
    private Integer availableSeats;
    private Integer bookedSeats;
    private List<SeatDetail> seats;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class SeatDetail {
        private Long id;
        private String seatRow;
        private Integer seatNumber;
        private String seatLabel; // e.g., "A1"
        private String seatType; // REGULAR, PREMIUM, VIP
        private BigDecimal price;
        private Boolean isAvailable;
        private Boolean isActive;
    }
}
