package com.example.travelmate.service;

import com.example.travelmate.dto.AITripRequest;
import com.example.travelmate.response.AITripResponse;


public interface AIService {
    AITripResponse generateTripPlan(AITripRequest request);
    String chatWithAI(String userMessage); // Add this line
}