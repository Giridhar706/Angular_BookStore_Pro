import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Book {
  id: number;
  title: string;
  price: number;
  publicationDate: string;
  description: string;
  discountPercentage: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private mockApiUrl = 'books.json';

  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.mockApiUrl);
  }
}
