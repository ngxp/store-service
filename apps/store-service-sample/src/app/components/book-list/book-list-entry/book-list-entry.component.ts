import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import type { Book } from '../../../shared/books/book.model';

@Component({
    selector: 'nss-book-list-entry',
    templateUrl: './book-list-entry.component.html',
    styleUrls: ['./book-list-entry.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class BookListEntryComponent {
    @Input()
    book: Book;
}
