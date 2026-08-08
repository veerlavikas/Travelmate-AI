package com.example.travelmate.dto;

import java.util.List;

public class AgentResponse {
    private String message;
    private List<BookingOption> options;

    // 1. No-Args Constructor (Added for Jackson/JSON stability)
    public AgentResponse() {}

    // 2. Parameterized Constructor
    public AgentResponse(String message, List<BookingOption> options) {
        this.message = message;
        this.options = options;
    }

    // Getters and Setters
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<BookingOption> getOptions() {
        return options;
    }

    public void setOptions(List<BookingOption> options) {
        this.options = options;
    }
}