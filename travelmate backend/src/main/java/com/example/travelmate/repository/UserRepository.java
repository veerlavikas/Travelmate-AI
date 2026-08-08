package com.example.travelmate.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.travelmate.entity.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}