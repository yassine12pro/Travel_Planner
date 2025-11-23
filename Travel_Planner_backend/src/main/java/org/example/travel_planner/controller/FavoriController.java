package org.example.travel_planner.controller;

import org.example.travel_planner.entity.Favori;
import org.example.travel_planner.entity.Utilisateur;
import org.example.travel_planner.repository.UtilisateurRepository;
import org.example.travel_planner.service.FavoriService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favoris")
public class FavoriController {

    private final FavoriService favoriService;
    private final UtilisateurRepository utilisateurRepository;


    public FavoriController(FavoriService favoriService,UtilisateurRepository utilisateurRepository) {
        this.favoriService = favoriService;
        this.utilisateurRepository= utilisateurRepository;
    }

    @PostMapping("/add")
    public ResponseEntity<Favori> addFavori(@RequestBody Favori favori,
                                            @AuthenticationPrincipal org.springframework.security.core.userdetails.User authUser) {
        // Récupérer l'utilisateur connecté depuis la base
        Utilisateur utilisateur = utilisateurRepository.findByEmail(authUser.getUsername())
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        favori.setUtilisateur(utilisateur);
        Favori savedFavori = favoriService.addFavori(favori);
        return ResponseEntity.ok(savedFavori);
    }


    @GetMapping("/user/{id}")
    public ResponseEntity<List<Favori>> getFavorisByUser(@PathVariable Long id) {
        return ResponseEntity.ok(favoriService.getFavorisByUtilisateur(id));
    }

    @DeleteMapping("/delete/{favoriId}")
    public ResponseEntity<?> deleteFavori(
            @PathVariable Long favoriId,
            @AuthenticationPrincipal org.springframework.security.core.userdetails.User authUser) {

        Utilisateur utilisateur = utilisateurRepository.findByEmail(authUser.getUsername())
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        favoriService.deleteFavori(favoriId, utilisateur.getId());

        return ResponseEntity.ok(Map.of("message", "Favori supprimé avec succès"));
    }
}