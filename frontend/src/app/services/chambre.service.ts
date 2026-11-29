import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Chambre } from '../models/chambre';

@Injectable({ providedIn: 'root' })
export class ChambreService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/chambres`;

  getAll(): Observable<Chambre[]> {
    return this.http.get<Chambre[]>(`${this.baseUrl}/getAll`);
  }

  add(chambre: Chambre): Observable<Chambre> {
    return this.http.post<Chambre>(`${this.baseUrl}/add`, chambre);
  }

  update(chambre: Chambre): Observable<Chambre> {
    return this.http.put<Chambre>(`${this.baseUrl}/update`, chambre);
  }

  delete(idChambre: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete/${idChambre}`);
  }

  getById(idChambre: number): Observable<Chambre> {
    const params = new HttpParams().set('idChambre', idChambre);
    return this.http.get<Chambre>(`${this.baseUrl}/get`, { params });
  }
}
