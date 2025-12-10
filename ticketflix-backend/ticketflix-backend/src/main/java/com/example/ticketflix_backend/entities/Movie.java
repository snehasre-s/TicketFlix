package com.example.ticketflix_backend.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "movies")
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Movie {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank
    @Column(nullable = false)
    private String title;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @NotNull
    @Column(nullable = false)
    private Integer duration; // in minutes
    
    @Column(length = 100)
    private String genre;
    
    @Column(length = 50)
    private String language;
    
    @Column(name = "release_date")
    private LocalDate releaseDate;
    
    @Column(precision = 2, scale = 1)
    private BigDecimal rating; // e.g., 4.5
    
    @Column(name = "poster_url", length = 500)
    private String posterUrl;
    
    @Column(name = "trailer_url", length = 500)
    private String trailerUrl;
    
    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Getters - manually defined to allow custom logic
    public Long getId() {
        return id;
    }
    
    public String getTitle() {
        return title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public Integer getDuration() {
        return duration;
    }
    
    public String getGenre() {
        return genre;
    }
    
    public String getLanguage() {
        return language;
    }
    
    public LocalDate getReleaseDate() {
        return releaseDate;
    }
    
    public BigDecimal getRating() {
        return rating;
    }
    
    // Custom getter to ensure poster URL has protocol
    public String getPosterUrl() {
        if (posterUrl == null || posterUrl.isEmpty()) {
            return posterUrl;
        }
        // If URL doesn't start with http:// or https://, prepend https://
        if (!posterUrl.startsWith("http://") && !posterUrl.startsWith("https://")) {
            return "https://" + posterUrl;
        }
        return posterUrl;
    }
    
    public String getTrailerUrl() {
        return trailerUrl;
    }
    
    public Boolean getIsActive() {
        return isActive;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    // Helper method to get formatted duration
    public String getFormattedDuration() {
        if (duration == null) return "N/A";
        int hours = duration / 60;
        int minutes = duration % 60;
        return String.format("%dh %dmin", hours, minutes);
    }
}