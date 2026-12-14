import { Component, OnInit } from '@angular/core';
import { CrudService } from '../../service/crud.service';

@Component({
  selector: 'app-books-list',
  templateUrl: './books-list.component.html',
  styleUrls: ['./books-list.component.css']
})
export class BooksListComponent implements OnInit {

  Books: any = [];
  editingId: any = null;
  editedBook: any = {};

  constructor(private crudService: CrudService) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  // Display books
  loadBooks(): void {
    this.crudService.getBooks().subscribe({
      next: (res) => {
        this.Books = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  // Edit a book
  editBook(book: any): void {
    this.editingId = book._id;
    this.editedBook = { ...book };
  }

  // Save updated book
  saveBook(): void {

    const updatedData = {
      isbn: this.editedBook.isbn,
      title: this.editedBook.title,
      author: this.editedBook.author,
      description: this.editedBook.description,
      published_year: this.editedBook.published_year,
      publisher: this.editedBook.publisher
    };

    this.crudService.updateBook(
      this.editingId, updatedData
    ).subscribe({

      next: () => {
        alert('Book updated successfully!');
        this.editingId = null;
        this.editedBook = {};
        this.loadBooks();
      },

      error: (err) => {
        console.error(err);
        alert('Unable to update book.');
      }
    });
  }

  // Cancel editing
  cancelEdit(): void {
    this.editingId = null;
    this.editedBook = {};
  }

  // Delete a book
  delete(id: any, i: any): void {

    if (window.confirm(
      'Are you sure you want to delete this book?'
    )) {

      this.crudService.deleteBook(id).subscribe({

        next: () => {
          this.Books.splice(i, 1);
          alert('Book deleted successfully!');
        },

        error: (err) => {
          console.error(err);
          alert('Unable to delete book.');
        }
      });
    }
  }
}