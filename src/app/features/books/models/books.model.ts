import { Author } from "../../authors/models/author.model";

export interface Book {
  name: string;
  id: string;
  title: string;
  isbn?: string;
  year: number;
  available: boolean;
  createdAt: Date;
  updatedAt: Date;
  author: Author;
}

export interface BookDTO {
  name: string;
  title: string;
  isbn?: string;
  publicationYear: number;
  genreIds?: string[];
  authorId: string;
  available?: boolean;
}