package com.example.travelmate.service;
import com.example.travelmate.entity.Destination;
import java.util.List;

public interface DestinationService {
    List<Destination> getAllDestinations();
    Destination getDestinationById(Long id);
}