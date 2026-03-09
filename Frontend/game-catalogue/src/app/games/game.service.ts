import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Game, GameAddEdit } from '../shared/game.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/games`;

  /** Fetch all games */
  getAll(): Observable<Game[]> {
    return this.http.get<Game[]>(this.apiUrl);
  }

  /** Fetch single game by id */
  getById(id: number): Observable<Game> {
    return this.http.get<Game>(`${this.apiUrl}/${id}`);
  }

  /** Create a new game — returns newly created game with its id */
  create(game: GameAddEdit): Observable<Game> {
    return this.http.post<Game>(this.apiUrl, game);
  }

  /** Update an existing game */
  update(id: number, game: GameAddEdit): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, game);
  }

  /** Delete a game */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
