package com.example.ticketflix_backend.repositories;

import com.example.ticketflix_backend.entities.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByName(Role.ERole name);

    Boolean existsByName(Role.ERole name);
}
