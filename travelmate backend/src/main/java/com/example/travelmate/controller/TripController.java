package com.example.travelmate.controller;
import com.example.travelmate.dto.TripRequest;
import com.example.travelmate.entity.Trip;
import com.example.travelmate.service.TripService;
import com.example.travelmate.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/trip") @RequiredArgsConstructor
public class TripController {
    private final TripService tripService;
    

    public TripController(TripService tripService) {
		super();
		this.tripService = tripService;
	}

	@PostMapping("/create")
    public ResponseEntity<ApiResponse<Trip>> create(@RequestBody TripRequest request) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Trip created", tripService.createTrip(request)));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Trip>>> getUserTrips(@PathVariable Long userId) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Success", tripService.getUserTrips(userId)));
    }
}