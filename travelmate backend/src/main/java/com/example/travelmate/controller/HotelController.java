package com.example.travelmate.controller;

import com.example.travelmate.entity.Hotel;
import com.example.travelmate.service.HotelService;
import com.example.travelmate.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/hotels")
@RequiredArgsConstructor
public class HotelController {

    private final HotelService hotelService;
    

    public HotelController(HotelService hotelService) {
		super();
		this.hotelService = hotelService;
	}

	@GetMapping
    public ResponseEntity<ApiResponse<List<Hotel>>> getAllHotels() {
        List<Hotel> hotels = hotelService.getAllHotels();
        return ResponseEntity.ok(new ApiResponse<>(true, "Hotels retrieved successfully", hotels));
    }

    @GetMapping("/city/{city}")
    public ResponseEntity<ApiResponse<List<Hotel>>> getHotelsByCity(@PathVariable String city) {
        List<Hotel> hotels = hotelService.getHotelsByCity(city);
        return ResponseEntity.ok(new ApiResponse<>(true, "Hotels retrieved for city: " + city, hotels));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Hotel>> getHotelById(@PathVariable Long id) {
        Hotel hotel = hotelService.getHotelById(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Hotel retrieved successfully", hotel));
    }
}