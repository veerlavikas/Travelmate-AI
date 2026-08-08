package com.example.travelmate.serviceImpl;

import com.example.travelmate.ai.TravelAIPlanner;
import com.example.travelmate.dto.AITripRequest;
import com.example.travelmate.dto.AgentResponse; // Import the new DTO
import com.example.travelmate.response.AITripResponse;
import com.example.travelmate.service.AIService;
import org.springframework.stereotype.Service;

@Service
public class AIServiceImpl implements AIService {

    private final TravelAIPlanner aiPlanner;

    public AIServiceImpl(TravelAIPlanner aiPlanner) {
        this.aiPlanner = aiPlanner;
    }

    @Override
    public AITripResponse generateTripPlan(AITripRequest request) {
        // 1. generateItinerary now returns a String (based on our last update)
        // If it returns AgentResponse, use: aiPlanner.generateItinerary(...).getMessage()
        String generatedItinerary = aiPlanner.generateItinerary(
                request.getCity(), 
                request.getDays(), 
                request.getBudget()
        );
        return new AITripResponse(generatedItinerary);
    }

    @Override
    public String chatWithAI(String userMessage) {
        // 2. processNaturalLanguage now returns an AgentResponse DTO
        // We call .getMessage() to convert the object back to a String for this method
        AgentResponse response = aiPlanner.processNaturalLanguage(userMessage);
        return response.getMessage(); 
    }
}