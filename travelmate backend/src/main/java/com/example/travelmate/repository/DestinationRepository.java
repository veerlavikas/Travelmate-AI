package com.example.travelmate.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.travelmate.entity.*;

import java.util.Optional;

public interface DestinationRepository extends JpaRepository<Destination, Long> {}