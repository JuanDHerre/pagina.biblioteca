import { Component, inject, signal } from '@angular/core';
import { AuthorsServices } from '../services/services';
import { Author } from '../models/author.model';

@Component({
  imports: [],
  selector: 'authors',
  styleUrl: './authors.scss',
  templateUrl: './authors.html', 
})
export class Authors {
    private _authorsService = inject(AuthorsServices);

  authors = signal<Author[]>([]);

  ngOnInit():void {
    this._authorsService.getAuthors().subscribe({
      next: (data) => {
        this.authors.set(data);
        console.log(data);
      },
      error:() => {
        console.log('No se consulto autores');
      }
    });
  }
}
