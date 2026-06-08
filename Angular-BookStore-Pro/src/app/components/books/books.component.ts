import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription, Observable } from 'rxjs';
import { DataService, Book } from '../../services/data.service';

@Component({
  selector: 'app-books',
  templateUrl: './books.component.html',
  styleUrls: ['./books.component.css'],
  standalone: false
})
export class BooksComponent implements OnInit, OnDestroy {
  // Method 1: Manual subscription
  booksManual: Book[] = [];
  private booksSubscription!: Subscription;

  // Method 2: Async pipe
  booksObservable$!: Observable<Book[]>;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    // 1. Manual subscription logic
    this.booksSubscription = this.dataService.getBooks().subscribe({
      next: (data) => {
        this.booksManual = data;
      },
      error: (err) => {
        console.error('Error fetching books manually:', err);
      }
    });

    // 2. Async pipe setup
    this.booksObservable$ = this.dataService.getBooks();
  }

  ngOnDestroy(): void {
    // Clean up manual subscription to prevent memory leaks
    if (this.booksSubscription) {
      this.booksSubscription.unsubscribe();
    }
  }
}
