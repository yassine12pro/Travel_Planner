package org.example.travel_planner.controller;


import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.example.travel_planner.dto.AuthRequestDto;
import org.example.travel_planner.dto.AuthResponseDto;
import org.example.travel_planner.dto.RegisterRequest;
import org.example.travel_planner.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        authService.register(request);
        return ResponseEntity.ok("Utilisateur enregistré avec succès");
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDto> login(@Valid @RequestBody AuthRequestDto request) {
        AuthResponseDto response = authService.authenticate(request);
        return ResponseEntity.ok(response);
    }
}
