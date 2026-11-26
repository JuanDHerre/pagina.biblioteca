export interface Author {
  id: string;
  name: string;
  nationality: string;
  birthYear?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthorDTO {
  name: string;
  nationality: string;
  birthYear?: number;
}