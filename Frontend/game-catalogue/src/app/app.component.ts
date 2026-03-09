import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar navbar-dark bg-dark px-3">
      <a class="navbar-brand" routerLink="/">Game Catalogue</a>
    </nav>

    <div class="container mt-4">
      <router-outlet />
    </div>
  `
})
export class AppComponent {}
