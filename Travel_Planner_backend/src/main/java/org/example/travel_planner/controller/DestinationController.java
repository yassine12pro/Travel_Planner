package org.example.travel_planner.controller;

import lombok.RequiredArgsConstructor;
import org.example.travel_planner.dto.DestinationInfo;
import org.example.travel_planner.service.DestinationService;
import org.example.travel_planner.service.VoyageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;


@RestController
@RequestMapping("/api/destinations")
@RequiredArgsConstructor
public class DestinationController {

    private final DestinationService destinationService;

    @GetMapping("/search")
    public ResponseEntity<?> search(@RequestParam String name) {
        return ResponseEntity.ok(destinationService.searchCountry(name));
    }

    @GetMapping("/all")
    public Object getAllCountries() {
        return destinationService.getAllCountries();
    }
}
