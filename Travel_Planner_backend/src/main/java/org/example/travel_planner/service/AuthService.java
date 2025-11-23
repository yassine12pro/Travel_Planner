package org.example.travel_planner.service;




import lombok.RequiredArgsConstructor;
import org.example.travel_planner.config.JwtUtil;
import org.example.travel_planner.dto.AuthRequestDto;
import org.example.travel_planner.dto.AuthResponseDto;
import org.example.travel_planner.dto.RegisterRequest;
import org.example.travel_planner.dto.UtilisateurDto;
import org.example.travel_planner.entity.Utilisateur;
import org.example.travel_planner.repository.UtilisateurRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UtilisateurRepository utilisateurRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public void register(RegisterRequest request) {
        if (utilisateurRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("L'email '" + request.getEmail() + "' est déjà utilisé.");
        }

        Utilisateur u = new Utilisateur();
        u.setNom(request.getNom());
        u.setEmail(request.getEmail());
        u.setMotDePasse(passwordEncoder.encode(request.getMotDePasse()));
        utilisateurRepository.save(u);
    }

    public AuthResponseDto authenticate(AuthRequestDto request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getMotDePasse())
            );
        } catch (BadCredentialsException e) {
            throw new IllegalArgumentException("Email ou mot de passe incorrect.");
        }

        var user = utilisateurRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Utilisateur introuvable."));

        String token = jwtUtil.generateToken(
                new org.springframework.security.core.userdetails.User(
                        user.getEmail(), user.getMotDePasse(),
                        java.util.List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
                )
        );

        return new AuthResponseDto(token, "Bearer" ,
                new UtilisateurDto(user.getId(), user.getEmail(), user.getRole().name()));
    }
}
