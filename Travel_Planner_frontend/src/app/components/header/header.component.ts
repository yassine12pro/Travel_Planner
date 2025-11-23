import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TokenStorageService } from '../../services/token-storage.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterModule,CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {

  isLoggedIn = false;
  user: any = null;

  constructor(private tokenStorage: TokenStorageService) {
     // s'abonner aux changements de connexion
    this.tokenStorage.loggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });
  }

  ngOnInit(): void {
    this.user = this.tokenStorage.getUser();
    this.isLoggedIn = !!this.user; // true si l'utilisateur est connecté
  }

  logout(): void {
    this.tokenStorage.signOut();
  }

}
