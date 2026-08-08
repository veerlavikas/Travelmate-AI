package com.example.travelmate.service;

import com.example.travelmate.dto.LoginRequest;
import com.example.travelmate.dto.RegisterRequest;
import com.example.travelmate.response.AuthResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}