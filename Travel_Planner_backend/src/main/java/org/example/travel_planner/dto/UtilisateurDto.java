package org.example.travel_planner.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Data
@AllArgsConstructor
@Getter
@Setter
public class UtilisateurDto {
    private Long id;
    private String email;
    private String role;
}
