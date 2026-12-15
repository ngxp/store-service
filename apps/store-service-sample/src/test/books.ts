import { faker } from '@faker-js/faker';
import { Book } from '../app/shared/books/book.model';
import { BookState } from '../app/store/books/books.reducer';

const books: BookState = {
    books: Array(20).fill(getBook())
};

export function getBook(): Book {
    return {
        author: faker.person.fullName(),
        title: faker.commerce.productName(),
        year: faker.number.int({ min: 2000, max: 2018 })
    };
}

export function getBooks(): BookState {
    return { ...books };
}
