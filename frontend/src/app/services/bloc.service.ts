import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Bloc } from '../models/bloc';

@Injectable({ providedIn: 'root' })
export class BlocService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/api/blocs`;

  getAll(): Observable<Bloc[]> {
    return this.http.get<Bloc[]>(`${this.baseUrl}/getAll`);
  }

  add(bloc: Bloc): Observable<Bloc> {
    return this.http.post<Bloc>(`${this.baseUrl}/add`, bloc);
  }

  update(bloc: Bloc): Observable<Bloc> {
    return this.http.put<Bloc>(`${this.baseUrl}/update`, bloc);
  }

  delete(idBloc: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete/${idBloc}`);
  }

  getById(idBloc: number): Observable<Bloc> {
    const params = new HttpParams().set('idBloc', idBloc);
    return this.http.get<Bloc>(`${this.baseUrl}/get`, { params });
  }
}
