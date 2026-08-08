package com.example.travelmate.serviceImpl;
import com.example.travelmate.dto.TripRequest;
import com.example.travelmate.entity.Trip;
import com.example.travelmate.entity.User;
import com.example.travelmate.exception.ResourceNotFoundException;
import com.example.travelmate.repository.TripRepository;
import com.example.travelmate.repository.UserRepository;
import com.example.travelmate.service.TripService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service @RequiredArgsConstructor
public class TripServiceImpl implements TripService {
    private final TripRepository tripRepo;
    private final UserRepository userRepo;
    
    

    public TripServiceImpl(TripRepository tripRepo, UserRepository userRepo) {
		super();
		this.tripRepo = tripRepo;
		this.userRepo = userRepo;
	}

    @Override
    public Trip createTrip(TripRequest req) {
        User user = userRepo.findById(req.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Build the trip using standard Java
        Trip trip = new Trip();
        trip.setUser(user);
        
        // Changed 'request' to 'req' on these three lines!
        trip.setDestination(req.getDestination());
        trip.setDays(req.getDays());
        trip.setBudget(req.getBudget());
        
        return tripRepo.save(trip);
    }

    @Override
    public List<Trip> getUserTrips(Long userId) {
        return tripRepo.findByUserId(userId);
    }
}