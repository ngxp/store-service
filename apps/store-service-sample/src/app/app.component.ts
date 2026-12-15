import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { BookStoreService } from './shared/books/book-store.service';

@Component({
    selector: 'nss-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent implements OnInit {

    constructor(
        private bookStore: BookStoreService
    ) {}

    ngOnInit() {
        this.bookStore.loadBooks();
    }
}
