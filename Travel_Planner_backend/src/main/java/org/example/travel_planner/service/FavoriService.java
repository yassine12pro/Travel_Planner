package org.example.travel_planner.service;

import org.example.travel_planner.entity.Favori;
import org.example.travel_planner.repository.FavoriRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FavoriService {

    private final FavoriRepository favoriRepository;

    public FavoriService(FavoriRepository favoriRepository) {
        this.favoriRepository = favoriRepository;
    }

    public Favori addFavori(Favori favori) {
        return favoriRepository.save(favori);
    }

    public List<Favori> getFavorisByUtilisateur(Long utilisateurId) {
        return favoriRepository.findByUtilisateurId(utilisateurId);
    }
    public void deleteFavori(Long favoriId, Long utilisateurId) {
        Favori favori = favoriRepository.findById(favoriId)
                .orElseThrow(() -> new RuntimeException("Favori introuvable"));

        // Vérifier que le favori appartient à l'utilisateur connecté
        if (!favori.getUtilisateur().getId().equals(utilisateurId)) {
            throw new RuntimeException("Accès non autorisé");
        }

        favoriRepository.delete(favori);
    }


}
