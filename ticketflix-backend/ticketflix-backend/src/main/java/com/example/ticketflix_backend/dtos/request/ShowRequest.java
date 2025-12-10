package com.example.ticketflix_backend.dtos.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class ShowRequest {
    @NotNull
    private Long movieId;
    @NotNull
    private Long screenId;
    @NotNull
    private LocalDate showDate;
    @NotNull
    private LocalTime showTime;
    @NotNull
    private BigDecimal basePrice;
    private Boolean isActive;
}