import { Routes } from '@angular/router';
import { GameListComponent } from './games/game-list/game-list.component';
import { GameEditComponent } from './games/game-edit/game-edit.component';

export const routes: Routes = [
  { path: '',          component: GameListComponent },
  { path: 'games/new', component: GameEditComponent },
  { path: 'games/:id', component: GameEditComponent },
  { path: '**',        redirectTo: '' }
];
