import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Books } from './features/books/books/books';
import { Authors } from './features/authors/authors/authors';

@Component({
  imports: [Books,Authors],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('front-library');
}
