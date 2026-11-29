import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Reservation } from '../models/reservation';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/reservations`;

  getAll(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.baseUrl}/getAll`);
  }

  ajouter(idBloc: number, cinEtudiant: number): Observable<Reservation> {
    const params = new HttpParams()
      .set('idBloc', idBloc)
      .set('cinEtudiant', cinEtudiant);
    return this.http.put<Reservation>(`${this.baseUrl}/ajouter-reservation`, null, { params });
  }

  annuler(cinEtudiant: number): Observable<Reservation> {
    const params = new HttpParams().set('cinEtudiant', cinEtudiant);
    return this.http.put<Reservation>(`${this.baseUrl}/annuler-reservation`, null, { params });
  }

  delete(idReservation: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete/${idReservation}`);
  }
}
