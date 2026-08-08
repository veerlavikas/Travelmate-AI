package com.example.travelmate.controller;

import com.example.travelmate.ai.TravelAIPlanner;
import com.example.travelmate.dto.AgentResponse; // <-- Make sure you created this DTO!
import com.example.travelmate.util.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AIController {

    private final TravelAIPlanner aiPlanner;

    public AIController(TravelAIPlanner aiPlanner) {
        this.aiPlanner = aiPlanner;
    }

    // ENDPOINT 1: The "Stateful Agent" Chat Endpoint (UPGRADED FOR JSON)
 // Inside AIController.java

    @PostMapping("/chat")
    // 1. Change <String> to <AgentResponse>
    public ResponseEntity<ApiResponse<AgentResponse>> chat(@RequestBody List<Map<String, Object>> chatHistory) {
        
        System.out.println("--- New Chat Turn ---");
        
        // 2. Change the variable type from String to AgentResponse
        AgentResponse aiResponse = aiPlanner.processChat(chatHistory);
        
        System.out.println("Agent Response text: " + aiResponse.getMessage());
        
        // 3. Return the object inside your ApiResponse wrapper
        return ResponseEntity.ok(new ApiResponse<>(true, "AI Response Success", aiResponse));
    }
    // ENDPOINT 2: For the Trip Planner Form (Backup)
    @PostMapping("/trip-plan")
    public ResponseEntity<ApiResponse<String>> tripPlan(@RequestBody Map<String, Object> body) {
        String city = (String) body.get("city");
        int days = Integer.parseInt(body.get("days").toString());
        double budget = Double.parseDouble(body.get("budget").toString());

        String itinerary = aiPlanner.generateItinerary(city, days, budget);
        System.out.println("Generated Itinerary: " + itinerary); 
        
        return ResponseEntity.ok(new ApiResponse<>(true, "Success", itinerary));
    }
}