package org.example.travel_planner.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Data
@AllArgsConstructor
@Getter @Setter
public class AuthResponseDto {
    private String token;
    private String type; // "Bearer"
    private UtilisateurDto user; // Ajouter cette ligne

}
