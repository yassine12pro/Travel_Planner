package org.example.travel_planner.dto;


import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AuthRequestDto {
    @NotBlank @Email
    private String email;

    @NotBlank
    private String motDePasse;
}

