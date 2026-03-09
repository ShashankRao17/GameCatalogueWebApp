import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgbModal, NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { Game } from '../../shared/game.model';
import { GameService } from '../game.service';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [RouterLink, NgbModalModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>Game Catalogue</h2>
      <a routerLink="/games/new" class="btn btn-primary">+ Add Game</a>
    </div>

    @if (loading) {
      <p class="text-muted">Loading games…</p>
    }

    @if (error) {
      <div class="alert alert-danger">{{ error }}</div>
    }

    @if (!loading && games.length > 0) {
      <table class="table table-striped table-hover">
        <thead class="table-dark">
        <tr>
          <th>Title</th>
          <th>Genre</th>
          <th>Platform</th>
          <th>Year</th>
          <th>Actions</th>
        </tr>
        </thead>
        <tbody>
          @for (game of games; track game.id) {
            <tr>
              <td>{{ game.title }}</td>
              <td>{{ game.genre }}</td>
              <td>{{ game.platform }}</td>
              <td>{{ game.releaseYear }}</td>
              <td>
                <a [routerLink]="['/games', game.id]" class="btn btn-sm btn-outline-secondary me-1">Edit</a>
                <button class="btn btn-sm btn-outline-danger" (click)="confirmDelete(game, deleteModal)">Delete</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    }

    @if (!loading && games.length === 0 && !error) {
      <p class="text-muted">No games yet. Add one!</p>
    }

    <ng-template #deleteModal let-modal>
      <div class="modal-header">
        <h5 class="modal-title">Confirm Delete</h5>
      </div>
      <div class="modal-body">
        Are you sure you want to delete <strong>{{ selectedGame?.title }}</strong>?
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" (click)="modal.dismiss()">Cancel</button>
        <button class="btn btn-danger" (click)="deleteConfirmed(modal)">Delete</button>
      </div>
    </ng-template>
  `
})
export class GameListComponent implements OnInit {
  private readonly gameService = inject(GameService);
  private readonly modalService = inject(NgbModal);
  private readonly cdr = inject(ChangeDetectorRef);

  games: Game[] = [];
  loading = false;
  error = '';
  selectedGame: Game | null = null;

  ngOnInit(): void {
    this.loadGames();
  }

  loadGames(): void {
    this.loading = true;
    this.error = '';

    this.gameService.getAll().subscribe({
      next: (data) => {
        console.log('Games received:', data);
        this.games = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
        this.error = 'Failed to load games. Is the API running?';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  confirmDelete(game: Game, modalTemplate: unknown): void {
    this.selectedGame = game;
    this.modalService.open(modalTemplate);
  }

  deleteConfirmed(modal: { close: () => void }): void {
    if (!this.selectedGame) return;

    this.gameService.delete(this.selectedGame.id).subscribe({
      next: () => {
        this.games = this.games.filter(g => g.id !== this.selectedGame!.id);
        modal.close();
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Delete failed.';
        modal.close();
      }
    });
  }
}
