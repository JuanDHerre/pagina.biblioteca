import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { BooksService } from '../services/books';
import { Book, BookDTO } from '../models/books.model';
import { BookHeader } from '../../../shared/ui/book-header/book-header';

@Component({
  selector: 'books',
  imports: [],
  schemas: [],
  styleUrl: './books.scss',
  templateUrl: './books.html',
})
export class Books {
  private _booksService = inject(BooksService);

  books = signal<Book[]>([]);


  ngOnInit():void {
    this._booksService.getBooks().subscribe({
      next: (data) => {
        this.books.set(data);
        console.log(data);
      },
      error:() => {
        console.log('No se consulto libros');
      }
    });
  }
  saveBook() {
    const payload: BookDTO = {
      name: 'Pepito',
      title: 'prueba ',
      publicationYear: 2023,
      authorId: '6abf1dc2c2d2b19493a9784f',
      isbn: '1234567890',
      available: true,
    };
    this._booksService.createBook(payload).subscribe({
      next: (data) => {
        console.log(data);
      },
      error: (error) => {
        console.log('Error al crear libro', error);
      }
    });
  }
}