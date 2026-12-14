
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../../service/crud.service';

@Component({
  selector: 'app-add-book',
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent {

  bookForm: FormGroup;

  constructor(
    public formBuilder: FormBuilder,
    private router: Router,
    private crudService: CrudService
  ) {
    this.bookForm = this.formBuilder.group({
      isbn: ['', Validators.required],
      title: ['', Validators.required],
      author: ['', Validators.required],
      description: ['', Validators.required],
      published_year: ['', Validators.required],
      publisher: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.bookForm.invalid) {
      alert('Please complete all fields.');
      return;
    }

    this.crudService.AddBook(this.bookForm.value).subscribe({
      next: (response) => {
        console.log(response);
        alert('Book added successfully!');
        this.router.navigateByUrl('/books-list');
      },
      error: (error) => {
        console.error(error);
        alert('Could not add book: ' + error);
      }
    });
  }
}
