import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Book, BookDTO } from '../models/books.model';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class BooksService {
    private postman = inject(HttpClient);
    private url = 'https://biblioteca-0qjp.onrender.com/api/v1/book';
    
    getBooks() {
        return this.postman.get<Book[]>(this.url);
    }

    getBookById(id: number) {
        return this.postman.get<Book>(`${this.url}/${id}`);
    }

    createBook(databook:BookDTO): Observable<Book> {
        return this.postman.post<Book>(this.url,databook);
    }
}