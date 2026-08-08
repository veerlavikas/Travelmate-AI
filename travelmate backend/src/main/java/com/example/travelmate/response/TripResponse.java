package com.example.travelmate.response;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data @AllArgsConstructor
public class TripResponse {
    private Long id;
    private String destination;
    private String itineraryData;
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getDestination() {
		return destination;
	}
	public void setDestination(String destination) {
		this.destination = destination;
	}
	public String getItineraryData() {
		return itineraryData;
	}
	public void setItineraryData(String itineraryData) {
		this.itineraryData = itineraryData;
	}
    
}