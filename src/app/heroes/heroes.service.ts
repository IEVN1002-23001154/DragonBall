import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable, timeout } from 'rxjs';
import { IHeroes, IHeroesResponse } from './heroes';

@Injectable({ providedIn: 'root' })
export class HeroesService {
  private readonly apiUrl = 'https://dragonball-api.com/api/characters';

  constructor(private http: HttpClient) {}

  obtenerHeroes(pagina: number = 1, limite: number = 12): Observable<IHeroesResponse> {
    const params = new HttpParams().set('page', pagina).set('limit', limite);
    return this.http.get<any>(this.apiUrl, { params }).pipe(
      timeout({ first: 15000 }),
      map((respuesta) => ({
        ...respuesta,
        items: (respuesta.items || []).map((personaje: any): IHeroes => ({
          id: personaje.id,
          imagen: personaje.image,
          nombre: personaje.name,
          description: personaje.description,
          race: personaje.race || 'Desconocida',
          gender: personaje.gender || 'Sin dato',
          ki: personaje.ki || 'Desconocido',
          maxKi: personaje.maxKi || 'Desconocido',
          affiliation: personaje.affiliation || 'Sin afiliación',
        })),
      })),
    );
  }
}
