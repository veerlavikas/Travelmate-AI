package com.example.travelmate.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.travelmate.entity.*;

import java.util.List;
import java.util.Optional;

public interface HotelRepository extends JpaRepository<Hotel, Long> {
    List<Hotel> findByCityIgnoreCase(String city);
}