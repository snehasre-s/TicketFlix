package com.example.ticketflix_backend.dtos.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class TheaterResponse {
    private Long id;
    private String name;
    private String location;
    private String city;
    private String state;
    private String pincode;
    private Integer totalScreens;
    private String facilities;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}