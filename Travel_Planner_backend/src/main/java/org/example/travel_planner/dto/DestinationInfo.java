package org.example.travel_planner.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DestinationInfo {
    private String nom;
    private String pays;
    private Double latitude;
    private Double longitude;
    private String imageUrl;
    private Map<String, Object> meteo;
}
