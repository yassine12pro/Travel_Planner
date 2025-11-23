import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { map, Observable } from 'rxjs';
import { TokenStorageService } from './token-storage.service';

export interface Favori {
  id: number;
  destinationNom: string;
  destinationPays: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class FavoriService {
  private baseUrl = `${environment.apiUrl}/api/favoris`;

  constructor(private http: HttpClient , private tokenStorage: TokenStorageService) {}

  addFavori(favori: Favori): Observable<Favori> {
    const headers = new HttpHeaders({
    Authorization: this.tokenStorage.getAuthHeader() ?? ''
  });

  return this.http.post<Favori>(`${this.baseUrl}/add`, favori, { headers });
  }

  getFavorisByUser(userId: number): Observable<Favori[]> {
  const headers = new HttpHeaders({
    Authorization: this.tokenStorage.getAuthHeader() ?? ''
  });

  return this.http.get(`${this.baseUrl}/user/${userId}`, { 
    headers, 
    responseType: 'text' // Force la réponse en texte pour debug
  }).pipe(
    map(response => {
      console.log('Réponse brute:', response);
      try {
        return JSON.parse(response);
      } catch (e) {
        console.error('Erreur parsing JSON:', e);
        throw e;
      }
    })
  );
}

deleteFavori(favoriId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${favoriId}`);
  }
}
