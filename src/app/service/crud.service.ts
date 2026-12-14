import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

  REST_API: string = 'http://localhost:8000/api';

  httpHeaders = new HttpHeaders().set(
    'Content-Type', 'application/json'
  );

  constructor(private httpClient: HttpClient) { }

  // Create a book
  AddBook(data: any): Observable<any> {
    return this.httpClient.post(
      `${this.REST_API}/add-book`, data
    );
  }

  // Read all books
  getBooks(): Observable<any> {
    return this.httpClient.get(this.REST_API);
  }

  // Read a single book
  getBook(id: any): Observable<any> {
    return this.httpClient.get(
      `${this.REST_API}/read-book/${id}`
    );
  }

  // Update a book
  updateBook(id: any, data: any): Observable<any> {
    return this.httpClient.put(
      `${this.REST_API}/update-book/${id}`,
      data,
      { headers: this.httpHeaders }
    );
  }

  // Delete a book
  deleteBook(id: any): Observable<any> {
    return this.httpClient.delete(
      `${this.REST_API}/delete-book/${id}`
    );
  }
}