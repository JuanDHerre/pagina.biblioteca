import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Author, AuthorDTO } from '../models/author.model';



@Service()
export class AuthorsServices {
        private postman = inject(HttpClient);
    private url = 'https://biblioteca-0qjp.onrender.com/api/v1/author';
    
    getAuthors() {
        return this.postman.get<Author[]>(this.url);
    }

    getAuthorById(id: number) {
        return this.postman.get<Author>(`${this.url}/${id}`);
    }

    createAuthor(databook:AuthorDTO) {
        return this.postman.post<Author>(this.url, databook);
}

}
