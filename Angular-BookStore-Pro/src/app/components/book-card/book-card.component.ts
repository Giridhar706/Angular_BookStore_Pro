import { Component, Input } from '@angular/core';
import { Book } from '../../services/data.service';

@Component({
  selector: 'app-book-card',
  templateUrl: './book-card.component.html',
  styleUrls: ['./book-card.component.css'],
  standalone: false
})
export class BookCardComponent {
  @Input() book!: Book;
}
