package com.example.travelmate.service;

import com.example.travelmate.dto.BookingRequest;
import com.example.travelmate.entity.Booking;
import java.util.List;

public interface BookingService {
    Booking createBooking(BookingRequest request);
    List<Booking> getUserBookings(Long userId);
    void cancelBooking(Long bookingId);
}