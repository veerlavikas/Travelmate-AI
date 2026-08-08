package com.example.travelmate.response;

public class AITripResponse {
    
    private String itinerary;

    // No-args constructor
    public AITripResponse() {
    }

    // All-args constructor (Fixes your error!)
    public AITripResponse(String itinerary) {
        this.itinerary = itinerary;
    }

    // Getter and Setter
    public String getItinerary() {
        return itinerary;
    }

    public void setItinerary(String itinerary) {
        this.itinerary = itinerary;
    }
}