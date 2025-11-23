package org.example.travel_planner.repository;

import org.example.travel_planner.entity.Favori;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FavoriRepository extends JpaRepository<Favori, Long> {
    List<Favori> findByUtilisateurId(Long utilisateurId);

}
