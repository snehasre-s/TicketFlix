package com.example.ticketflix_backend.dtos.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class BookingRequest {
    @NotNull
    private Long showId;

    @NotEmpty
    private List<Long> seatIds;

    @NotNull
    private String paymentMethod;
}