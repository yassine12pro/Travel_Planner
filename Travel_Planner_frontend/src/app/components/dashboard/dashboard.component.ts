import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TokenStorageService } from '../../services/token-storage.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule , CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  userName = 'Yassine'; // récupéré via auth service
  favoriteCount = 5;
  recentTripsCount = 3;
  totalEstimatedCost = 1250;
    isLoggedIn = false;
      user: any = null;



  dailyDestination = {
    name: 'Paris',
    region: 'Europe',
    imageUrl: 'https://source.unsplash.com/400x200/?paris'
  };
  constructor(private tokenStorage: TokenStorageService) {
       // s'abonner aux changements de connexion
      this.tokenStorage.loggedIn$.subscribe(status => {
        this.isLoggedIn = status;
      });
    }

  ngOnInit() {
    // Ici tu peux charger les infos via API (favorites, trips, user name...)
    this.user = this.tokenStorage.getUser();
    this.isLoggedIn = !!this.user; // true si l'utilisateur est connecté
  }

  openCostCalculator() {
    // Rediriger vers le composant de calcul du coût estimé
  }
}
