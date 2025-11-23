import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DestinationService {
  private baseUrl = `${environment.apiUrl}/api/destinations`;

  constructor(private http: HttpClient) {}

  searchDestination(name: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/search`, { params: { name } });
  }

  getAllCountries(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/all`);
  }
}
