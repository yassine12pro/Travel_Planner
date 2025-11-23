import { Injectable } from '@angular/core';
import { AuthResponse } from '../models/auth-response.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  private TOKEN_KEY = 'auth-token';
  private TYPE_KEY = 'auth-type';
    private USER_KEY = 'auth-user'; // ajouter

    // Observable pour suivre l'état de connexion
  private loggedInSubject = new BehaviorSubject<boolean>(!!this.getUser());
  loggedIn$ = this.loggedInSubject.asObservable();


  saveAuth(resp: AuthResponse): void {
    localStorage.setItem(this.TOKEN_KEY, resp.token);
    localStorage.setItem(this.TYPE_KEY, resp.type ?? 'Bearer');
    localStorage.setItem(this.USER_KEY, JSON.stringify(resp.user)); // stocker user
     this.loggedInSubject.next(true); // notifier la connexion
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getAuthHeader(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const type = localStorage.getItem(this.TYPE_KEY) ?? 'Bearer';
    return `${type} ${token}`;
  }

   getUser(): any | null { // récupérer utilisateur
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  signOut(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.TYPE_KEY);
    localStorage.removeItem(this.USER_KEY);
        this.loggedInSubject.next(false); // notifier la déconnexion
  }
}
