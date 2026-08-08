package com.example.travelmate.serviceImpl;

import com.example.travelmate.dto.BookingRequest;
import com.example.travelmate.entity.Booking;
import com.example.travelmate.entity.Hotel;
import com.example.travelmate.exception.CustomException;
import com.example.travelmate.exception.ResourceNotFoundException;
import com.example.travelmate.repository.BookingRepository;
import com.example.travelmate.repository.HotelRepository;
import com.example.travelmate.repository.UserRepository;
import com.example.travelmate.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final HotelRepository hotelRepository;
    

    public BookingServiceImpl(BookingRepository bookingRepository, UserRepository userRepository,
			HotelRepository hotelRepository) {
		super();
		this.bookingRepository = bookingRepository;
		this.userRepository = userRepository;
		this.hotelRepository = hotelRepository;
	}

	@Override
    public Booking createBooking(BookingRequest request) {
        // 1. Validate User
        if (!userRepository.existsById(request.getUserId())) {
            throw new ResourceNotFoundException("User not found");
        }

        // 2. Validate Hotel & Calculate Price
        Hotel hotel = hotelRepository.findById(request.getHotelId())
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found"));

        if (request.getCheckOutDate().isBefore(request.getCheckInDate()) || 
            request.getCheckOutDate().isEqual(request.getCheckInDate())) {
            throw new CustomException("Check-out date must be after check-in date");
        }

        long daysBetween = ChronoUnit.DAYS.between(request.getCheckInDate(), request.getCheckOutDate());
        double calculatedTotalPrice = daysBetween * hotel.getPrice();

        // 3. Build and Save Booking
     // 3. Build and Save Booking using standard Java
        Booking booking = new Booking();
        booking.setUserId(request.getUserId());
        booking.setHotelId(request.getHotelId());
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setTotalPrice(calculatedTotalPrice);

        return bookingRepository.save(booking);
    }

    @Override
    public List<Booking> getUserBookings(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }
        return bookingRepository.findByUserId(userId);
    }

    @Override
    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));
        bookingRepository.delete(booking);
    }
}