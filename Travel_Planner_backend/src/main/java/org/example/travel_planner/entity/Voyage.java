package org.example.travel_planner.entity;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity @Getter
@Setter
public class Voyage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titre;
    private String destinationNom;
    private String destinationPays;
    private Double latitude;
    private Double longitude;
    private String imageUrl;
    private Double budget;
    private LocalDate dateDepart;
    private LocalDate dateRetour;

    @ManyToOne
    @JoinColumn(name = "utilisateur_id")
    private Utilisateur utilisateur;


}
