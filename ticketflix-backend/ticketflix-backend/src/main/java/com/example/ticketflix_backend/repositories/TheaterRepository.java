package com.example.ticketflix_backend.repositories;

import com.example.ticketflix_backend.entities.Theater;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TheaterRepository extends JpaRepository<Theater, Long> {
    
    List<Theater> findByIsActiveTrue();
    
    List<Theater> findByCityAndIsActiveTrue(String city);
    
    @Query("SELECT DISTINCT t.city FROM Theater t WHERE t.isActive = true ORDER BY t.city")
    List<String> findDistinctCities();
    
    List<Theater> findByNameContainingIgnoreCaseAndIsActiveTrue(String name);
}