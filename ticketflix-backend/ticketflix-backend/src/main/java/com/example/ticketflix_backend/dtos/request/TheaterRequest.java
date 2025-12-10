package com.example.ticketflix_backend.dtos.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class TheaterRequest {
    @NotBlank
    private String name;
    @NotBlank
    private String location;
    @NotBlank
    private String city;
    private String state;
    private String pincode;
    @NotNull
    private Integer totalScreens;
    private String facilities;
    private Boolean isActive;
}