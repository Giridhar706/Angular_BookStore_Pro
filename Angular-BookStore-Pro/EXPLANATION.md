# BookStore Pro - Project Explanation

This document explains the technical implementation of Observables and Pipes in the **BookStore Pro** Angular application.

---

## 1. How Observables Were Implemented

In this assignment, `DataService` acts as the single source of truth for retrieving books data. It exposes a `getBooks()` method which performs an HTTP GET request to a local mock API (`books.json`) using Angular's `HttpClient`. This request returns an `Observable<Book[]>`.

In the parent `BooksComponent`, we demonstrate two different consumption patterns side-by-side to highlight their distinct advantages and usage:

### Method 1: Manual Subscription in TypeScript
* **Implementation:** Inside `ngOnInit`, we call `dataService.getBooks().subscribe(...)` and assign the result to the component's `booksManual` array.
* **Cleanup (Critical):** To prevent memory leaks, we store the subscription in a private variable (`booksSubscription`) and call `.unsubscribe()` inside the `ngOnDestroy` lifecycle hook. This ensures that when the component is destroyed, any active subscription is terminated.

### Method 2: Async Pipe in HTML
* **Implementation:** Inside `ngOnInit`, we assign the Observable returned by `dataService.getBooks()` directly to a component property `booksObservable$`.
* **Cleanup:** In the template, we loop over the data using `*ngFor="let book of booksObservable$ | async"`. The `async` pipe automatically subscribes, unwraps the data, renders it, and handles the unsubscription when the component is destroyed. This is the cleanest and most declarative approach in Angular.

---

## 2. Which Pipes Were Used and Why

To transform the book details, the application utilizes 4 built-in pipes and 1 custom pipe inside the `BookCardComponent` template:

1. **`UpperCasePipe` (`book.title | uppercase`)**
   * *Why:* Converts the book title to all uppercase letters for a consistent, bold card header.
2. **`DatePipe` (`book.publicationDate | date:'mediumDate'`)**
   * *Why:* Formats the raw string-based publication date (e.g. `2008-08-01`) into a human-readable medium date (e.g. `Aug 1, 2008`).
3. **`CurrencyPipe` (`book.price | currency:'INR':'symbol'`)**
   * *Why:* Displays the base and discounted prices formatted as Indian Rupees (INR) with the local rupee symbol (`₹`), showing two decimal places for currency consistency.
4. **`SlicePipe` (`book.description | slice:0:50`)**
   * *Why:* Truncates the long book descriptions to only the first 50 characters, ensuring that all book cards maintain a uniform height and grid alignment.
5. **Custom `DiscountPipe` (`book.price | discount:book.discountPercentage`)**
   * *Why:* This custom pipe takes the original price and discount percentage as arguments, and calculates the final discounted price: `price - (price * discountPercentage / 100)`.
   * *Chaining:* The output is returned as a number, allowing it to be chained directly into the built-in `CurrencyPipe` (`{{ book.price | discount:book.discountPercentage | currency:'INR':'symbol' }}`) for immediate currency formatting.
