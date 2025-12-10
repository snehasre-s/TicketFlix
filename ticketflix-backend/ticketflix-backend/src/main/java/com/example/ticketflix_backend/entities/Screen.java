package com.example.ticketflix_backend.entities;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "screens",
       uniqueConstraints = @UniqueConstraint(columnNames = {"theater_id", "screen_number"}),
       indexes = @Index(name = "idx_theater", columnList = "theater_id"))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Screen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Column(name = "screen_number", nullable = false)
    private Integer screenNumber;

    @NotBlank
    @Column(length = 100)
    private String name;

    @NotNull
    @Column(name = "total_seats", nullable = false)
    @Builder.Default
    private Integer totalSeats = 100;

    @Column(name = "screen_type", length = 50)
    private String screenType; // e.g., 2D, 3D, IMAX

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "theater_id", nullable = false)
    private Theater theater;

    @OneToMany(mappedBy = "screen", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Show> shows = new ArrayList<>();

    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Helper methods
    public void addShow(Show show) {
        shows.add(show);
        show.setScreen(this);
    }

    public void removeShow(Show show) {
        shows.remove(show);
        show.setScreen(null);
    }
}