package com.example.ticketflix_backend.repositories;

import com.example.ticketflix_backend.entities.Seat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SeatRepository extends JpaRepository<Seat, Long> {
    List<Seat> findByScreenIdAndIsActiveTrue(Long screenId);
}