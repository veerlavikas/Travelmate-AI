package com.example.travelmate.service;

import com.example.travelmate.entity.Hotel;
import java.util.List;

public interface HotelService {
    List<Hotel> getAllHotels();
    List<Hotel> getHotelsByCity(String city);
    Hotel getHotelById(Long id);
}