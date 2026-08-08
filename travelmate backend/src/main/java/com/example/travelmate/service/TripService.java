package com.example.travelmate.service;
import com.example.travelmate.dto.TripRequest;
import com.example.travelmate.entity.Trip;
import java.util.List;

public interface TripService {
    Trip createTrip(TripRequest request);
    List<Trip> getUserTrips(Long userId);
}