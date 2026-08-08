package com.example.travelmate.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.travelmate.entity.*;

import java.util.List;
import java.util.Optional;

public interface TripRepository extends JpaRepository<Trip, Long> {
    List<Trip> findByUserId(Long userId);
}