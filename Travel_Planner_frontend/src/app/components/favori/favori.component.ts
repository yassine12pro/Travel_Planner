import { Component, OnInit } from '@angular/core';
import { FavoriService, Favori } from '../../services/favori.service';
import { TokenStorageService } from '../../services/token-storage.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-favori',
  imports: [CommonModule, FormsModule],
  templateUrl: './favori.component.html',
  styleUrls: ['./favori.component.css']
})
export class FavoriComponent implements OnInit {

  favoris: Favori[] = [];
  userId!: number;

  constructor(
    private favoriService: FavoriService,
    private tokenService: TokenStorageService
  ) {}

  ngOnInit(): void {
    const user = this.tokenService.getUser();
    if (user && user.id) {
      this.userId = user.id;
      this.loadFavoris();
    } else {
      console.error("Aucun utilisateur connecté !");
    }
  }

  loadFavoris(): void {
    this.favoriService.getFavorisByUser(this.userId).subscribe({
      next: (data) => {
        this.favoris = data;
        console.log("Favoris chargés : ", data);
      },
      error: (err) => {
        console.error("Erreur chargement favoris : ", err);
      }
    });
  }

  deleteFavori(favoriId: number) {
    if (confirm("Voulez-vous supprimer ce favori ?")) {
      this.favoriService.deleteFavori(favoriId).subscribe({
        next: () => {
          this.favoris = this.favoris.filter(f => f.id !== favoriId);
        },
        error: (err) => console.error(err)
      });
    }
  }
  
}
