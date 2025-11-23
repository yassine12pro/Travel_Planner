package org.example.travel_planner.service;

import org.example.travel_planner.repository.VoyageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class VoyageService {

    @Autowired
    private VoyageRepository voyageRepository;

    public List<Map<String, Object>> getAllDestinations() {
        List<Object[]> list = voyageRepository.findDistinctDestinations();
        List<Map<String, Object>> destinations = new ArrayList<>();

        for (Object[] obj : list) {
            Map<String, Object> map = new HashMap<>();
            map.put("nom", obj[0]);
            map.put("pays", obj[1]);
            map.put("imageUrl", obj[2]);
            destinations.add(map);
        }

        return destinations;
    }
}
