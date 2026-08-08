package com.example.travelmate.serviceImpl;
import com.example.travelmate.entity.Destination;
import com.example.travelmate.exception.ResourceNotFoundException;
import com.example.travelmate.repository.DestinationRepository;
import com.example.travelmate.service.DestinationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service @RequiredArgsConstructor
public class DestinationServiceImpl implements DestinationService {
    private final DestinationRepository repo;
    

    public DestinationServiceImpl(DestinationRepository repo) {
		super();
		this.repo = repo;
	}

	@Override
    public List<Destination> getAllDestinations() { return repo.findAll(); }

    @Override
    public Destination getDestinationById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Destination not found"));
    }
}