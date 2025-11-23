package org.example.travel_planner.service;

import lombok.RequiredArgsConstructor;
import org.example.travel_planner.dto.DestinationInfo;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;


@Service
@RequiredArgsConstructor
public class DestinationService {

    private final RestTemplate restTemplate = new RestTemplate();

    public Object searchCountry(String name) {
        String url = "https://restcountries.com/v3.1/name/" + name;
        try {
            Object[] countries = restTemplate.getForObject(url, Object[].class);
            return countries;
        } catch (Exception e) {
            return Map.of("error", "Country not found");
        }
    }


    // ✅ Nouvelle méthode : obtenir tous les pays
    public List<Map<String, Object>> getAllCountries() {
        String url = "https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population";
        try {
            ResponseEntity<List<Map<String, Object>>> response = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    null,
                    new ParameterizedTypeReference<List<Map<String, Object>>>() {}
            );
            return response.getBody();
        } catch (Exception e) {
            e.printStackTrace();
            return List.of(); // renvoie un tableau vide au lieu d’un objet
        }
    }
}
