import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';
import { GameService } from '../game.service';

/**
 * PAGE 2: Create / Edit form
 */
@Component({
  selector: 'app-game-edit',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-6">

        <h2>{{ isEditMode ? 'Edit Game' : 'Add New Game' }}</h2>

        <div class="alert alert-danger" *ngIf="error">{{ error }}</div>

        <form [formGroup]="form" (ngSubmit)="save()">

          <div class="mb-3">
            <label class="form-label">Title</label>
            <input formControlName="title" class="form-control"
                   [class.is-invalid]="isInvalid('title')" />
            <div class="invalid-feedback" *ngIf="form.get('title')?.errors?.['required']">
              Title is required.
            </div>
            <div class="invalid-feedback" *ngIf="form.get('title')?.errors?.['maxlength']">
              Title cannot exceed 200 characters.
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Genre</label>
            <input formControlName="genre" class="form-control"
                   [class.is-invalid]="isInvalid('genre')" />
            <div class="invalid-feedback" *ngIf="form.get('genre')?.errors?.['required']">
              Genre is required.
            </div>
            <div class="invalid-feedback" *ngIf="form.get('genre')?.errors?.['maxlength']">
              Genre cannot exceed 100 characters.
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Platform</label>
            <input formControlName="platform" class="form-control"
                   [class.is-invalid]="isInvalid('platform')" />
            <div class="invalid-feedback" *ngIf="form.get('platform')?.errors?.['required']">
              Platform is required.
            </div>
            <div class="invalid-feedback" *ngIf="form.get('platform')?.errors?.['maxlength']">
              Platform cannot exceed 100 characters.
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Release Year</label>
            <input formControlName="releaseYear" type="number" class="form-control"
                   [class.is-invalid]="isInvalid('releaseYear')" />
            <div class="invalid-feedback" *ngIf="form.get('releaseYear')?.errors?.['required']">
              Release year is required.
            </div>
            <div class="invalid-feedback" *ngIf="form.get('releaseYear')?.errors?.['min']">
              Release year must be between 1970 or later.
            </div>
          </div>

          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" [disabled]="saving">
              {{ saving ? 'Saving…' : 'Save' }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="cancel()">Cancel</button>
          </div>

        </form>
      </div>
    </div>
  `
})
export class GameEditComponent implements OnInit {
  private readonly gameService = inject(GameService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  isEditMode = false;
  gameId = 0;
  saving = false;
  error = '';

  form: FormGroup = this.fb.group({
    title:       ['', [Validators.required, Validators.maxLength(200)]],
    genre:       ['', [Validators.required, Validators.maxLength(100)]],
    platform:    ['', [Validators.required, Validators.maxLength(100)]],
    releaseYear: [new Date().getFullYear(), [Validators.required, Validators.min(1970)]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.isEditMode = true;
      this.gameId = Number(idParam);
      this.loadGame(this.gameId);
    }
  }

  private loadGame(id: number): void {
    this.gameService.getById(id).subscribe({
      next: (game) => {
        this.form.patchValue(game);
      },
      error: () => {
        this.error = 'Could not load game.';
      }
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const value = this.form.value;

    if (this.isEditMode) {
      this.gameService.update(this.gameId, value).subscribe({
        next: () => this.router.navigate(['/']),
        error: () => {
          this.error = 'Save failed. Please try again.';
          this.saving = false;
        }
      });
    } else {
      this.gameService.create(value).subscribe({
        next: () => this.router.navigate(['/']),
        error: () => {
          this.error = 'Save failed. Please try again.';
          this.saving = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control?.invalid && control?.touched);
  }
}
