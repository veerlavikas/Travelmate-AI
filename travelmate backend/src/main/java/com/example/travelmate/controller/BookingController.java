package com.example.travelmate.controller;

import com.example.travelmate.dto.BookingRequest;
import com.example.travelmate.entity.Booking;
import com.example.travelmate.service.BookingService;
import com.example.travelmate.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;
    

    public BookingController(BookingService bookingService) {
		super();
		this.bookingService = bookingService;
	}

    @PostMapping
    public ResponseEntity<ApiResponse<Booking>> createBooking(@RequestBody BookingRequest request) {
        Booking booking = bookingService.createBooking(request);
        // Added <Booking> explicitly
        return ResponseEntity.ok(new ApiResponse<Booking>(true, "Booking created successfully", booking));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<Booking>>> getUserBookings(@PathVariable Long userId) {
        List<Booking> bookings = bookingService.getUserBookings(userId);
        // Added <List<Booking>> explicitly
        return ResponseEntity.ok(new ApiResponse<List<Booking>>(true, "User bookings retrieved", bookings));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> cancelBooking(@PathVariable Long id) {
        bookingService.cancelBooking(id);
        // Clean, readable, and no nulls!
        return ResponseEntity.ok(new ApiResponse<>(true, "Booking cancelled successfully"));
    }
}