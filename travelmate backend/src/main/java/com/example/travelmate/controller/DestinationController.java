package com.example.travelmate.controller;
import com.example.travelmate.entity.Destination;
import com.example.travelmate.service.DestinationService;
import com.example.travelmate.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/destinations") @RequiredArgsConstructor
public class DestinationController {
    private final DestinationService destinationService;
    
    

    public DestinationController(DestinationService destinationService) {
		super();
		this.destinationService = destinationService;
	}

	@GetMapping
    public ResponseEntity<ApiResponse<List<Destination>>> getAll() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Success", destinationService.getAllDestinations()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Destination>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(new ApiResponse<>(true, "Success", destinationService.getDestinationById(id)));
    }
}