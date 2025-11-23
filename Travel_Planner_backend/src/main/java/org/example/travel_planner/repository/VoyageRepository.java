package org.example.travel_planner.repository;

import org.example.travel_planner.entity.Voyage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VoyageRepository extends JpaRepository<Voyage, Long> {

    // Si tu veux éviter les doublons par nom+pays
    @Query("SELECT DISTINCT v.destinationNom, v.destinationPays, v.imageUrl FROM Voyage v")
    List<Object[]> findDistinctDestinations();
}
